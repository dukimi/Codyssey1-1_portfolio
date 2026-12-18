/**
 * theme.js — 다크 모드 토글
 *
 * 흐름: [버튼 click] → [themeState.theme 변경] → [renderTheme()로 화면 반영] → [localStorage 저장]
 * 초기값 우선순위: localStorage에 저장된 값 → 시스템 설정(prefers-color-scheme) → light
 */

const THEME_STORAGE_KEY = 'portfolio-theme';

// 상태(State): 지금 화면이 어떤 테마인지
const themeState = {
  theme: 'light',
};

// 처음 접속했을 때 사용할 테마 결정
const getInitialTheme = () => {
  const savedTheme = localStorage.getItem(THEME_STORAGE_KEY);
  if (savedTheme === 'light' || savedTheme === 'dark') {
    return savedTheme;
  }

  // 보너스: 저장된 값이 없으면 운영체제의 다크 모드 설정을 따른다
  const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
  return prefersDark ? 'dark' : 'light';
};

// 렌더링: 상태를 읽어서 DOM에 반영만 한다
const renderTheme = () => {
  const { theme } = themeState;
  const isDark = theme === 'dark';
  const toggleButton = document.querySelector('#theme-toggle');
  const toggleIcon = document.querySelector('.theme-toggle__icon');

  // <html data-theme="dark"> → CSS의 [data-theme="dark"] 변수가 적용됨
  document.documentElement.setAttribute('data-theme', theme);
  toggleIcon.textContent = isDark ? '☀️' : '🌙';
  toggleButton.setAttribute('aria-label', isDark ? '라이트 모드로 전환' : '다크 모드로 전환');
};

// 상태 변경 함수: 상태를 바꾸고 → (필요하면 저장하고) → 다시 렌더링
const setTheme = (nextTheme, { save = true } = {}) => {
  themeState.theme = nextTheme;
  if (save) {
    localStorage.setItem(THEME_STORAGE_KEY, nextTheme);
  }
  renderTheme();
};

const initTheme = () => {
  const toggleButton = document.querySelector('#theme-toggle');

  // 1) 초기 테마 적용 (저장은 하지 않음 → 사용자가 직접 고른 값만 저장)
  setTheme(getInitialTheme(), { save: false });

  // 2) 이벤트 연결: 클릭하면 반대 테마로
  toggleButton.addEventListener('click', () => {
    const nextTheme = themeState.theme === 'dark' ? 'light' : 'dark';
    setTheme(nextTheme);
  });

  // 3) 사용자가 직접 고른 적이 없다면, 시스템 설정이 바뀔 때 따라간다
  window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', (event) => {
    if (localStorage.getItem(THEME_STORAGE_KEY)) return;
    setTheme(event.matches ? 'dark' : 'light', { save: false });
  });
};
