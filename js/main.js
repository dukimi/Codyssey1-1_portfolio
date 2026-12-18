/**
 * main.js — 앱 시작점
 *
 * index.html에서 가장 마지막에 defer로 연결되므로,
 * 이 파일이 실행될 때는 HTML 파싱과 앞선 JS 파일 로드가 모두 끝나 있다.
 */

const initApp = () => {
  initTheme(); // theme.js
  initNavigation(); // navigation.js
  initScrollEffects(); // scroll.js
  initRevealAnimation(); // scroll.js
  initTyping(); // typing.js
  initProjects(); // projects.js
  initContactForm(); // form.js

  // 푸터 저작권 연도를 올해로 자동 변경
  document.querySelector('#current-year').textContent = new Date().getFullYear();
};

initApp();
