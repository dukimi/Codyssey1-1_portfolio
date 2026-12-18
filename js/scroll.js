/**
 * scroll.js — 네비게이션 배경 변경 / 스크롤 탑 버튼 / 스크롤 애니메이션
 *
 * 흐름: [scroll 이벤트] → [scrollState 변경] → [renderScrollUI()로 클래스 토글]
 */

// 기준값 (README "주요 기능 기준값" 표와 반드시 일치시킬 것)
const SCROLL_CONFIG = {
  headerThreshold: 60, // 60px 이상 스크롤 → 헤더 배경색 변경
  scrollTopThreshold: 300, // 300px 이상 스크롤 → 스크롤 탑 버튼 표시
  revealThreshold: 0.2, // 요소가 20% 이상 보이면 등장 애니메이션
};

// 상태(State)
const scrollState = {
  isHeaderScrolled: false,
  isScrollTopVisible: false,
};

// 렌더링
const renderScrollUI = () => {
  const { isHeaderScrolled, isScrollTopVisible } = scrollState;
  const header = document.querySelector('#header');
  const scrollTopButton = document.querySelector('#scroll-top');

  header.classList.toggle('scrolled', isHeaderScrolled);
  scrollTopButton.classList.toggle('show', isScrollTopVisible);
};

// scroll 이벤트 핸들러: 현재 위치로 "다음 상태"를 계산
const handleScroll = () => {
  const { scrollY } = window;
  const { headerThreshold, scrollTopThreshold } = SCROLL_CONFIG;

  const nextHeaderScrolled = scrollY >= headerThreshold;
  const nextScrollTopVisible = scrollY >= scrollTopThreshold;

  // 상태가 바뀌지 않았다면 DOM을 건드리지 않는다 (불필요한 렌더링 방지)
  if (
    nextHeaderScrolled === scrollState.isHeaderScrolled &&
    nextScrollTopVisible === scrollState.isScrollTopVisible
  ) {
    return;
  }

  scrollState.isHeaderScrolled = nextHeaderScrolled;
  scrollState.isScrollTopVisible = nextScrollTopVisible;
  renderScrollUI();
};

const initScrollEffects = () => {
  const scrollTopButton = document.querySelector('#scroll-top');

  // passive: true → 스크롤 성능 최적화 (preventDefault를 쓰지 않는다는 약속)
  window.addEventListener('scroll', handleScroll, { passive: true });

  scrollTopButton.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  // 새로고침 시 스크롤 위치가 중간이어도 바로 맞는 상태로 그리기
  handleScroll();
};

// Intersection Observer: 요소가 화면에 들어오면 .visible 추가
const initRevealAnimation = () => {
  const revealElements = document.querySelectorAll('.reveal');

  const observer = new IntersectionObserver(
    (entries, currentObserver) => {
      entries.forEach(({ isIntersecting, target }) => {
        if (!isIntersecting) return;
        target.classList.add('visible');
        currentObserver.unobserve(target); // 한 번 나타나면 더 이상 관찰하지 않음
      });
    },
    { threshold: SCROLL_CONFIG.revealThreshold }
  );

  revealElements.forEach((element) => observer.observe(element));
};
