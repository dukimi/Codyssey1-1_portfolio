/**
 * typing.js — Hero 타자기 효과 (보너스)
 *
 * 흐름: [setTimeout 타이머] → [typingState 변경] → [renderTyping()으로 글자 표시]
 */

// ✏️ 원하는 문구로 바꿔도 됩니다
const TYPING_CONFIG = {
  words: ['프론트엔드 개발자', '문제 해결을 즐기는 개발자', '꾸준히 기록하는 학습자'],
  typeSpeed: 100, // 한 글자 쓰는 간격(ms)
  deleteSpeed: 50, // 한 글자 지우는 간격(ms)
  holdDelay: 1500, // 다 쓴 뒤 멈춰 있는 시간(ms)
};

// 상태(State)
const typingState = {
  wordIndex: 0, // 몇 번째 문구인지
  charIndex: 0, // 몇 글자까지 보여 줄지
  isDeleting: false, // 지우는 중인지
};

// 렌더링
const renderTyping = () => {
  const { wordIndex, charIndex } = typingState;
  const currentWord = TYPING_CONFIG.words[wordIndex];
  document.querySelector('#typing-text').textContent = currentWord.slice(0, charIndex);
};

// 한 번 실행될 때마다 상태를 한 단계 진행시키고, 다음 실행을 예약한다
const tickTyping = () => {
  const { words, typeSpeed, deleteSpeed, holdDelay } = TYPING_CONFIG;
  const { wordIndex, charIndex, isDeleting } = typingState;
  const currentWord = words[wordIndex];
  let delay = isDeleting ? deleteSpeed : typeSpeed;

  if (!isDeleting && charIndex === currentWord.length) {
    // 다 썼으면 → 잠시 멈췄다가 지우기 시작
    typingState.isDeleting = true;
    delay = holdDelay;
  } else if (isDeleting && charIndex === 0) {
    // 다 지웠으면 → 다음 문구로
    typingState.isDeleting = false;
    typingState.wordIndex = (wordIndex + 1) % words.length;
    delay = typeSpeed * 3;
  } else {
    // 한 글자 쓰거나 지우기
    typingState.charIndex = charIndex + (isDeleting ? -1 : 1);
  }

  renderTyping();
  setTimeout(tickTyping, delay);
};

const initTyping = () => {
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // 움직임 줄이기 설정 사용자는 첫 문구를 바로 보여 주고 끝
  if (prefersReducedMotion) {
    typingState.charIndex = TYPING_CONFIG.words[0].length;
    renderTyping();
    return;
  }

  tickTyping();
};
