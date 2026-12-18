/**
 * navigation.js — 햄버거 메뉴 토글 + 부드러운 스크롤
 *
 * 흐름: [햄버거 click] → [navState.isMenuOpen 변경] → [renderMenu()로 .active 토글]
 */

const MOBILE_BREAKPOINT = 768;

// 상태(State): 모바일 메뉴가 열려 있는지
const navState = {
  isMenuOpen: false,
};

// 렌더링: 상태에 맞춰 클래스와 접근성 속성을 바꾼다
const renderMenu = () => {
  const { isMenuOpen } = navState;
  const hamburger = document.querySelector('#hamburger');
  const navMenu = document.querySelector('#nav-menu');

  // classList.toggle('active', 조건) → 조건이 true면 추가, false면 제거
  navMenu.classList.toggle('active', isMenuOpen);
  hamburger.classList.toggle('active', isMenuOpen);
  hamburger.setAttribute('aria-expanded', String(isMenuOpen));
  hamburger.setAttribute('aria-label', isMenuOpen ? '메뉴 닫기' : '메뉴 열기');
};

const setMenuOpen = (isOpen) => {
  navState.isMenuOpen = isOpen;
  renderMenu();
};

// 해당 섹션으로 부드럽게 이동 (CSS scroll-margin-top 덕분에 헤더에 가려지지 않음)
const scrollToSection = (targetId) => {
  const target = document.querySelector(targetId);
  if (!target) return;

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  target.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth', block: 'start' });
};

const initNavigation = () => {
  const hamburger = document.querySelector('#hamburger');
  // 본문 바로가기(.skip-link)는 기본 동작(포커스 이동)을 유지해야 하므로 제외
  const anchorLinks = document.querySelectorAll('a[href^="#"]:not(.skip-link)');

  // 1) 햄버거 버튼: 누를 때마다 열림 ↔ 닫힘
  hamburger.addEventListener('click', () => {
    setMenuOpen(!navState.isMenuOpen);
  });

  // 2) 앵커 링크: 기본 "순간 이동"을 막고 부드럽게 스크롤 + 모바일 메뉴 닫기
  anchorLinks.forEach((link) => {
    link.addEventListener('click', (event) => {
      const targetId = link.getAttribute('href');
      if (targetId === '#') return;

      event.preventDefault();
      scrollToSection(targetId);
      history.pushState(null, '', targetId); // 주소창 해시(#about 등)도 갱신
      setMenuOpen(false);
    });
  });

  // 3) 메뉴가 열린 채로 화면을 넓히면 자동으로 닫기
  window.addEventListener('resize', () => {
    if (window.innerWidth >= MOBILE_BREAKPOINT && navState.isMenuOpen) {
      setMenuOpen(false);
    }
  });

  // 4) ESC 키로 메뉴 닫기 (키보드 사용자 배려)
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && navState.isMenuOpen) {
      setMenuOpen(false);
      hamburger.focus();
    }
  });
};
