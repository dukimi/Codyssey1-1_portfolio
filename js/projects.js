/**
 * projects.js — GitHub API 연동 + 언어별 필터
 *
 * 흐름 1: [페이지 로드 / 재시도 click] → [status: loading → success | empty | error] → [renderProjects()]
 * 흐름 2: [필터 버튼 click] → [filter 변경] → [renderProjects()로 카드 목록 변경]
 */

const GITHUB_API_URL = 'https://api.github.com/users/dukimi/repos';
const ALL_FILTER = 'All';
const NO_LANGUAGE = '기타';

// 상태(State) — React의 useState처럼 "통째로 새 객체로 교체"하는 방식
let projectState = {
  status: 'idle', // 'idle' | 'loading' | 'success' | 'empty' | 'error'
  repos: [],
  filter: ALL_FILTER,
  errorMessage: '',
};

// 상태 변경 함수: 바뀐 부분만 받아 합치고 → 다시 렌더링
const setProjectState = (partialState) => {
  projectState = { ...projectState, ...partialState };
  renderProjects();
};

/* ---------- 작은 도우미 함수들 ---------- */

// innerHTML에 외부 데이터를 넣기 전에 HTML 특수문자를 바꿔 XSS를 막는다
const escapeHTML = (text = '') =>
  String(text).replace(/[&<>"']/g, (char) => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;',
  })[char]);

const formatDate = (dateString) =>
  new Date(dateString).toLocaleDateString('ko-KR', { year: 'numeric', month: 'short', day: 'numeric' });

const getRepoLanguage = ({ language }) => language ?? NO_LANGUAGE;

const toggleHidden = (element, shouldHide) => {
  element.classList.toggle('is-hidden', shouldHide);
};

/* ---------- 데이터 가공 (배열 메서드) ---------- */

// map: 저장소 배열 → 언어 이름 배열 → Set으로 중복 제거
const getLanguages = (repos) => [ALL_FILTER, ...new Set(repos.map(getRepoLanguage))];

// filter: 선택한 언어의 저장소만 남기기
const getFilteredRepos = () => {
  const { repos, filter } = projectState;
  if (filter === ALL_FILTER) return repos;
  return repos.filter((repo) => getRepoLanguage(repo) === filter);
};

/* ---------- 템플릿 (템플릿 리터럴 + 구조분해 할당) ---------- */

const createProjectCard = (repo) => {
  const {
    name,
    description,
    html_url: htmlUrl,
    homepage,
    stargazers_count: stars,
    updated_at: updatedAt,
  } = repo;

  const demoLink = homepage
    ? `<a class="project-card__link" href="${escapeHTML(homepage)}" target="_blank" rel="noopener noreferrer">Live Demo →</a>`
    : '';

  return `
    <article class="project-card">
      <div class="project-card__top">
        <span class="project-card__lang">${escapeHTML(getRepoLanguage(repo))}</span>
        <span class="project-card__stars" aria-label="스타 ${stars}개">★ ${stars}</span>
      </div>
      <h3 class="project-card__title">${escapeHTML(name)}</h3>
      <p class="project-card__desc">${escapeHTML(description ?? '아직 설명이 없는 저장소입니다.')}</p>
      <p class="project-card__meta">최근 업데이트 · <time datetime="${updatedAt}">${formatDate(updatedAt)}</time></p>
      <div class="project-card__links">
        <a class="project-card__link" href="${escapeHTML(htmlUrl)}" target="_blank" rel="noopener noreferrer">GitHub 보기 →</a>
        ${demoLink}
      </div>
    </article>
  `;
};

const createFilterButton = (language) => {
  const { repos, filter } = projectState;
  const isActive = language === filter;
  const count = language === ALL_FILTER
    ? repos.length
    : repos.filter((repo) => getRepoLanguage(repo) === language).length;
  const label = language === ALL_FILTER ? '전체' : language;

  return `
    <button type="button" class="filter-btn${isActive ? ' active' : ''}" data-language="${escapeHTML(language)}" aria-pressed="${isActive}">
      ${escapeHTML(label)}<span class="filter-btn__count">${count}</span>
    </button>
  `;
};

const STATUS_TEMPLATES = {
  loading: () => `
    <div class="spinner" aria-hidden="true"></div>
    <p class="status__message">로딩 중...</p>
    <p class="status__detail">GitHub에서 저장소 목록을 가져오고 있습니다.</p>
  `,
  error: (message) => `
    <p class="status__icon" aria-hidden="true">⚠️</p>
    <p class="status__message">프로젝트를 불러올 수 없습니다</p>
    <p class="status__detail">${escapeHTML(message)}</p>
    <button type="button" class="btn btn--primary" id="retry-btn">다시 시도</button>
  `,
  empty: () => `
    <p class="status__icon" aria-hidden="true">📭</p>
    <p class="status__message">표시할 프로젝트가 없습니다</p>
  `,
};

/* ---------- 렌더링: 상태 하나를 보고 화면 전체를 결정 ---------- */

const renderProjects = () => {
  const { status, repos, errorMessage } = projectState;
  const filterBox = document.querySelector('#project-filters');
  const statusBox = document.querySelector('#projects-status');
  const grid = document.querySelector('#projects-grid');

  grid.setAttribute('aria-busy', String(status === 'loading'));

  // 1) 로딩 / 에러 / 빈 상태
  if (status === 'loading' || status === 'error' || status === 'empty') {
    statusBox.innerHTML = STATUS_TEMPLATES[status](errorMessage);
    toggleHidden(statusBox, false);
    toggleHidden(filterBox, true);
    toggleHidden(grid, true);
    return;
  }

  // 2) 성공 상태
  if (status === 'success') {
    filterBox.innerHTML = getLanguages(repos).map(createFilterButton).join('');
    toggleHidden(filterBox, false);

    const filteredRepos = getFilteredRepos();

    // 필터 결과가 0개일 때도 빈 상태 UI
    if (filteredRepos.length === 0) {
      statusBox.innerHTML = STATUS_TEMPLATES.empty();
      toggleHidden(statusBox, false);
      toggleHidden(grid, true);
      return;
    }

    grid.innerHTML = filteredRepos.map(createProjectCard).join('');
    statusBox.innerHTML = '';
    toggleHidden(statusBox, true);
    toggleHidden(grid, false);
  }
};

/* ---------- 비동기 데이터 요청 ---------- */

const fetchProjects = async () => {
  setProjectState({ status: 'loading', errorMessage: '' });

  try {
    const response = await fetch(`${GITHUB_API_URL}?sort=updated&per_page=100`);

    // fetch는 403/404여도 reject하지 않으므로 직접 확인해서 에러를 던진다
    if (response.status === 403 || response.status === 429) {
      throw new Error('GitHub API 요청 한도(시간당 60회)를 초과했습니다. 잠시 후 다시 시도해 주세요.');
    }
    if (response.status === 404) {
      throw new Error('GitHub 사용자를 찾을 수 없습니다.');
    }
    if (!response.ok) {
      throw new Error(`서버 응답에 문제가 있습니다. (HTTP ${response.status})`);
    }

    const data = await response.json();
    const repos = data.filter(({ fork }) => !fork); // 포크한 저장소는 제외

    setProjectState({
      status: repos.length > 0 ? 'success' : 'empty',
      repos,
      filter: ALL_FILTER,
    });
  } catch (error) {
    // 인터넷 끊김 등 네트워크 오류는 TypeError로 들어온다
    const message = error instanceof TypeError ? '네트워크 연결을 확인해 주세요.' : error.message;
    setProjectState({ status: 'error', errorMessage: message });
  }
};

const initProjects = () => {
  const filterBox = document.querySelector('#project-filters');
  const statusBox = document.querySelector('#projects-status');

  // 이벤트 위임: 버튼이 나중에 innerHTML로 새로 생겨도 부모에서 한 번에 처리
  filterBox.addEventListener('click', (event) => {
    const button = event.target.closest('.filter-btn');
    if (!button) return;
    const { language } = button.dataset;
    setProjectState({ filter: language });
  });

  statusBox.addEventListener('click', (event) => {
    if (event.target.closest('#retry-btn')) {
      fetchProjects();
    }
  });

  fetchProjects();
};
