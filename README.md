# 반응형 포트폴리오 웹사이트

> HTML · CSS · Vanilla JavaScript만으로 만든 반응형 포트폴리오입니다.
> **"이벤트 → 상태 변경 → 화면 업데이트"** 흐름을 직접 구현하며 React 학습 전 필수 개념(DOM 조작, 이벤트, 비동기)을 익히는 것이 목표입니다.
> 디자인은 [코디세이(Codyssey)](https://codyssey.kr) 사이트의 브랜드 블루(`#0470fc`), 굵은 한글 타이포그래피, 다크 톤을 참고했습니다.

---

## 📌 이 문서 읽는 법 (표기 규칙)

| 표시 | 의미 |
|---|---|
| ✏️ **[직접 입력]** | 작업하면서 **본인 정보·결과물로 바꿔야 하는 곳**입니다. (이메일, 자기소개, URL 등) |
| 📸 **[스크린샷]** | 작업 중/후에 **캡처한 이미지를 넣어야 하는 곳**입니다. |
| ✅ **확인** | 그 단계가 끝났을 때 브라우저에서 반드시 확인할 항목입니다. 모두 통과해야 다음 단계로 넘어가세요. |
| 💡 | 왜 이렇게 작성했는지에 대한 설명입니다. (발표/면접 대비용) |

이 문서는 두 부분으로 되어 있습니다.

- **Part 1. 프로젝트 소개** — 제출용 README 내용 (프로젝트 설명, 사용 기술, 배포 URL, 스크린샷, 개념 설명)
- **Part 2. 단계별 개발 가이드** — Step 0부터 순서대로 따라 하면 동일한 완성본이 나옵니다.

> 💡 이 파일을 그대로 저장소의 `README.md`로 사용하면 됩니다. 모든 ✏️ / 📸 표시를 채우면 제출용 README가 완성됩니다.

---

## 📑 목차

- [Part 1. 프로젝트 소개](#part-1-프로젝트-소개)
  - [1. 배포 URL & 저장소](#1-배포-url--저장소)
  - [2. 스크린샷](#2-스크린샷)
  - [3. 사용 기술](#3-사용-기술)
  - [4. 주요 기능 & 기준값](#4-주요-기능--기준값)
  - [5. 폴더 구조](#5-폴더-구조)
  - [6. 요구사항 체크리스트](#6-요구사항-체크리스트)
  - [7. 상태 → 렌더링 흐름](#7-상태--렌더링-흐름)
  - [8. 핵심 개념 설명](#8-핵심-개념-설명)
- [Part 2. 단계별 개발 가이드](#part-2-단계별-개발-가이드)
  - [Step 0. 준비물](#step-0-준비물)
  - [Step 1. 폴더 만들기](#step-1-폴더-만들기)
  - [Step 2. 이미지 준비](#step-2-이미지-준비)
  - [Step 3. HTML 작성 (index.html)](#step-3-html-작성-indexhtml)
  - [Step 4. CSS 작성 (css/style.css)](#step-4-css-작성-cssstylecss)
  - [Step 5. 다크 모드 (js/theme.js)](#step-5-다크-모드-jsthemejs)
  - [Step 6. 햄버거 메뉴 & 부드러운 스크롤 (js/navigation.js)](#step-6-햄버거-메뉴--부드러운-스크롤-jsnavigationjs)
  - [Step 7. 스크롤 효과 (js/scroll.js)](#step-7-스크롤-효과-jsscrolljs)
  - [Step 8. 타이핑 효과 (js/typing.js)](#step-8-타이핑-효과-jstypingjs)
  - [Step 9. GitHub API 연동 (js/projects.js)](#step-9-github-api-연동-jsprojectsjs)
  - [Step 10. 문의 폼 (js/form.js)](#step-10-문의-폼-jsformjs)
  - [Step 11. 앱 시작점 (js/main.js)](#step-11-앱-시작점-jsmainjs)
  - [Step 12. 전체 기능 테스트](#step-12-전체-기능-테스트)
  - [Step 13. GitHub(brzslv) 업로드 & GitHub Pages 배포](#step-13-githubbrzslv-업로드--github-pages-배포)
  - [Step 14. 스크린샷 촬영 & README 마무리](#step-14-스크린샷-촬영--readme-마무리)
  - [문제 해결 (FAQ)](#문제-해결-faq)

---

# Part 1. 프로젝트 소개

## 1. 배포 URL & 저장소

| 항목 | 주소 |
|---|---|
| 🌐 배포 사이트 (GitHub Pages) | ✏️ **[직접 입력]** `https://brzslv.github.io/portfolio/` ← Step 13 완료 후 실제 주소로 확인·수정 |
| 📁 GitHub 저장소 | ✏️ **[직접 입력]** `https://github.com/brzslv/portfolio` ← Step 13 완료 후 실제 주소로 확인·수정 |
| 🔗 Projects 섹션 데이터 출처 | `https://api.github.com/users/김동은/repos` |

> 학교 프로젝트 과제 규정에 따라 **본 계정이 아닌 부계정 `brzslv`** 로 저장소를 만들고 GitHub Pages에 배포했습니다. (Projects 섹션은 본 계정 `김동은`의 저장소 목록을 불러옵니다.)
> 부계정 연결 과정은 [2-5. 배포 과정 (brzslv 계정)](#2-5-배포-과정-brzslv-계정)에 스크린샷으로 첨부했습니다.

---

## 2. 스크린샷

> 📸 **[스크린샷]** Step 14에서 캡처한 이미지를 `images/screenshots/` 폴더에 아래 파일명 그대로 저장하면 자동으로 표시됩니다.

### 2-1. 데스크톱 (1280px 이상)

| 라이트 모드 | 다크 모드 |
|---|---|
| ![데스크톱 라이트 모드](images/screenshots/desktop-light.png) | ![데스크톱 다크 모드](images/screenshots/desktop-dark.png) |

### 2-2. 모바일 (390px)

| 라이트 모드 | 다크 모드 | 햄버거 메뉴 열림 |
|---|---|---|
| ![모바일 라이트 모드](images/screenshots/mobile-light.png) | ![모바일 다크 모드](images/screenshots/mobile-dark.png) | ![모바일 메뉴](images/screenshots/mobile-menu.png) |

### 2-3. Projects 상태 UI

| 로딩 | 성공 + 필터 | 에러 | 빈 상태 |
|---|---|---|---|
| ![로딩 상태](images/screenshots/state-loading.png) | ![성공 상태](images/screenshots/state-success.png) | ![에러 상태](images/screenshots/state-error.png) | ![빈 상태](images/screenshots/state-empty.png) |

### 2-4. 폼 유효성 검사

| 에러 메시지 표시 | 전송 성공 | 이메일 수신 성공 |
|---|---|---|
| ![폼 에러](images/screenshots/form-error.png) | ![폼 성공](images/screenshots/form-success.png) | ![Formspree 수신 메일](images/screenshots/formspree-mail.png)

### 2-5. 배포 과정 (brzslv 계정)

| ① brzslv 로그인 상태 | ② brzslv 저장소 생성 | ③ git push (brzslv) | ④ Pages 설정 & 배포 완료 |
|---|---|---|---|
| ![brzslv 로그인](images/screenshots/deploy-1-login.png) | ![저장소 생성](images/screenshots/deploy-2-repo.png) | ![git push](images/screenshots/deploy-3-push.png) | ![Pages 설정](images/screenshots/deploy-4-pages.png) |

---

## 3. 사용 기술

| 분류 | 기술 | 사용 내용 |
|---|---|---|
| 마크업 | **HTML5** | 시맨틱 태그(`header`, `nav`, `main`, `section`, `article`, `footer`, `figure`, `address`, `time`), 접근성 속성(`alt`, `aria-*`, `label for`) |
| 스타일 | **CSS3** | CSS 변수(`:root`, `[data-theme="dark"]`), Flexbox, Grid(`auto-fit` + `minmax`), 미디어 쿼리(모바일 퍼스트), `transition`, `@keyframes` |
| 스크립트 | **JavaScript (ES6+)** | `const`/`let`, 화살표 함수, 템플릿 리터럴, 구조분해 할당, 전개 연산자, `map`/`filter`/`forEach`, `fetch` + `async`/`await`, `try`/`catch` |
| Web API | DOM, `localStorage`, `IntersectionObserver`, `matchMedia` | 상태 저장, 스크롤 애니메이션, 시스템 다크 모드 감지 |
| 외부 API | GitHub REST API | `GET /users/김동은/repos` |
| 폰트/아이콘 | Pretendard (jsDelivr CDN), Devicon (jsDelivr CDN) | 한글 웹폰트, 기술 스택 아이콘 |
| 배포 | GitHub Pages | `brzslv` 계정, `main` 브랜치 `/ (root)` |
| (선택) 폼 전송 | Formspree | 실제 이메일 전송 (주소 미입력 시 데모 모드) |

---

## 4. 주요 기능 & 기준값

### 4-1. 기능 목록

| 구분 | 기능 | 구현 파일 |
|---|---|---|
| 필수 | 반응형 레이아웃 (모바일 → 768px 태블릿 → 1024px 데스크톱) | `css/style.css` |
| 필수 | 햄버거 메뉴 토글 (`classList.toggle('active')`) | `js/navigation.js` |
| 필수 | 부드러운 스크롤 (앵커 링크 + `event.preventDefault()`) | `js/navigation.js` |
| 필수 | 스크롤 시 네비게이션 배경 변경 | `js/scroll.js` |
| 필수 | 스크롤 탑 버튼 | `js/scroll.js` |
| 필수 | 스크롤 등장 애니메이션 (Intersection Observer) | `js/scroll.js` |
| 필수 | 다크 모드 토글 + `localStorage` 저장 | `js/theme.js` |
| 필수 | GitHub API 연동 + 로딩/성공/에러/빈 상태 UI | `js/projects.js` |
| 필수 | 문의 폼 유효성 검사 (필수값, 이메일 형식, 에러 메시지) | `js/form.js` |
| 보너스 | 언어별 프로젝트 필터 (`array.filter()`) | `js/projects.js` |
| 보너스 | Hero 타이핑 효과 | `js/typing.js` |
| 보너스 | 시스템 다크 모드 감지 (`prefers-color-scheme`) | `js/theme.js` |
| 보너스 | Formspree 실제 이메일 전송 | `js/form.js` |

### 4-2. 기준값 (과제에서 "README에 명시"하라고 한 값)

| 항목 | 기준값 | 코드 위치 |
|---|---|---|
| 스크롤 탑 버튼 표시 | **300px 이상** 스크롤 | `js/scroll.js` → `SCROLL_CONFIG.scrollTopThreshold` |
| 네비게이션 배경색 변경 | **60px 이상** 스크롤 | `js/scroll.js` → `SCROLL_CONFIG.headerThreshold` |
| Intersection Observer 임계값 | **0.2** (요소가 20% 이상 보이면 등장) | `js/scroll.js` → `SCROLL_CONFIG.revealThreshold` |
| 반응형 브레이크포인트 | **768px**(태블릿), **1024px**(데스크톱) | `css/style.css` [4-14], [4-15] |
| 다크 모드 저장 키 | `localStorage`의 `portfolio-theme` (`"light"` / `"dark"`) | `js/theme.js` → `THEME_STORAGE_KEY` |
| 메시지 최소 길이 | 10자 | `js/form.js` → `MESSAGE_MIN_LENGTH` |

> 💡 기준값을 바꾸면 이 표도 반드시 같이 수정하세요.

---

## 5. 폴더 구조

```
portfolio/
├── index.html            # 메인 페이지 (시맨틱 마크업)
├── README.md             # 이 문서
├── css/
│   └── style.css         # 전체 스타일 (변수 → 공통 → 섹션별 → 반응형 순서)
├── js/
│   ├── theme.js          # 다크 모드 (상태: theme)
│   ├── navigation.js     # 햄버거 메뉴, 부드러운 스크롤 (상태: isMenuOpen)
│   ├── scroll.js         # 헤더 배경, 스크롤 탑, 등장 애니메이션 (상태: isHeaderScrolled, isScrollTopVisible)
│   ├── typing.js         # Hero 타이핑 효과 (상태: wordIndex, charIndex, isDeleting)
│   ├── projects.js       # GitHub API + 필터 (상태: status, repos, filter, errorMessage)
│   ├── form.js           # 문의 폼 검증/전송 (상태: values, errors, touched, status)
│   └── main.js           # 모든 init 함수를 호출하는 시작점
└── images/
    ├── logo-mark.svg     # 로고 + 파비콘
    ├── icon-mail.svg     # 메일 아이콘
    ├── profile.jpg       # 프로필 사진 (✏️ 본인 사진)
    └── screenshots/      # README용 스크린샷 (📸)
```

> 💡 **JS를 기능별 파일로 나눈 이유**: 파일 하나 = 기능 하나 = 상태 하나. React에서 컴포넌트마다 자기 상태를 갖는 구조와 같은 감각을 미리 익히기 위해서입니다. 모든 파일은 `defer`로 연결되어 **적힌 순서대로** 실행되고, 마지막의 `main.js`가 각 기능의 `init` 함수를 호출합니다.

---

## 6. 요구사항 체크리스트

<details>
<summary><b>펼쳐서 보기 (과제 요구사항 ↔ 구현 위치 대응표)</b></summary>

### HTML
| 요구사항 | 구현 | 위치 |
|---|---|---|
| Hero / About / Skills / Projects / Contact / Footer 섹션 | ✅ | `index.html` |
| `div`만이 아닌 시맨틱 태그 사용 | ✅ `header`, `nav`, `main`, `section`, `article`, `footer`, `figure`, `address`, `time`, `dl` | `index.html` |
| 각 섹션으로 이동하는 앵커 링크 | ✅ `href="#about"` 등 | `<nav>` |
| 이미지 포함 + 모든 이미지에 `alt` | ✅ 로고, 프로필, 기술 아이콘, 메일/GitHub 아이콘 | `index.html` |
| `label`과 입력 요소 `for`-`id` 연결 | ✅ `for="name"`↔`id="name"`, `email`, `message` | Contact 폼 |
| 외부 CSS/JS 올바르게 연결 | ✅ `<link href="css/style.css">`, `<script src="js/*.js" defer>` | `<head>` |

### CSS
| 요구사항 | 구현 | 위치 |
|---|---|---|
| `:root`로 색상·폰트·간격 변수 정의 | ✅ | [4-1] |
| 다크 모드 변수 `[data-theme="dark"]` 별도 정의 | ✅ | [4-2] |
| 네비게이션 Flexbox (로고 왼쪽, 메뉴 오른쪽) | ✅ `justify-content: space-between` | [4-5] `.nav` |
| Projects 카드 Grid (`auto-fit`, `minmax`) | ✅ `repeat(auto-fit, minmax(min(280px, 100%), 1fr))` | [4-9] `.projects__grid` |
| 모바일 퍼스트, 768px / 1024px | ✅ `@media (min-width: ...)` | [4-14], [4-15] |
| 모바일에서 메뉴 숨김 + 햄버거 표시 | ✅ | [4-5], [4-14] |
| 버튼·카드 hover + transition | ✅ `.btn:hover`, `.project-card:hover`, `.skill-group:hover` | [4-4], [4-8], [4-9] |
| 카드 `box-shadow` | ✅ `--shadow-card`, `--shadow-card-hover` | [4-1], [4-9] |
| 인라인 스타일 금지 | ✅ `style="..."` 0개 (JS에서도 `element.style` 대신 `classList` 사용) | 전체 |

### JavaScript
| 요구사항 | 구현 | 위치 |
|---|---|---|
| `defer`로 연결 | ✅ | `<head>` |
| `var` 금지, `const`/`let` 사용 | ✅ | 전체 |
| `onclick` 금지, `addEventListener` 사용 | ✅ | 전체 |
| `querySelector` / `querySelectorAll` | ✅ | 전체 |
| `textContent` / `innerHTML` | ✅ `textContent`: theme, typing, form / `innerHTML`: projects | |
| `classList.add` / `remove` / `toggle` | ✅ `add`/`remove`: form.js `renderForm`, scroll.js / `toggle`: navigation, scroll, projects | |
| `click` / `submit` / `scroll` / `input` 이벤트 | ✅ | navigation·theme / form / scroll / form |
| `event.preventDefault()` | ✅ 앵커 링크 클릭, 폼 제출 | navigation.js, form.js |
| 화살표 함수, 템플릿 리터럴, 구조분해 할당 | ✅ | 전체 (특히 projects.js `createProjectCard`) |
| `map` / `filter` / `forEach` | ✅ `map`: 데이터→카드 HTML / `filter`: 포크 제외·언어 필터 / `forEach`: 폼 필드·관찰 대상 순회 | projects.js, form.js, scroll.js |
| `fetch` + `async`/`await` + `try`/`catch` | ✅ | projects.js `fetchProjects` |
| 로딩 / 성공 / 에러(+재시도) / 빈 상태 UI | ✅ | projects.js `renderProjects` |
| 403(레이트 리밋) 시 에러 UI | ✅ 403·429 처리 | projects.js |
| 다크 모드 `localStorage` 저장 & 새로고침 유지 | ✅ | theme.js |
| 상태 → 렌더링 흐름 3개 이상 | ✅ 6개 (아래 7번 참고) | |

</details>

---

## 7. 상태 → 렌더링 흐름

모든 기능은 같은 패턴으로 만들었습니다.

```
① 사용자 이벤트 (click, input, submit, scroll)
        ↓
② 상태 변경 함수 호출 (setTheme, setProjectState, setFormState ...)
        ↓
③ 상태 객체 갱신 (themeState, projectState, formState ...)
        ↓
④ render 함수가 "상태만 보고" DOM을 다시 그림 (renderTheme, renderProjects, renderForm ...)
```

```mermaid
flowchart LR
    A[사용자 이벤트] --> B[setState 함수]
    B --> C[(상태 객체)]
    C --> D[render 함수]
    D --> E[화면 DOM]
```

| # | 이벤트 | 상태 변경 | 화면 업데이트 |
|---|---|---|---|
| 1 | 테마 버튼 `click` | `themeState.theme`: `'light'` ↔ `'dark'` | `<html data-theme>` 변경 → CSS 변수 교체 → 전체 색상 변경, 아이콘 🌙/☀️ 변경 |
| 2 | 페이지 로드 / 재시도 `click` | `projectState.status`: `loading` → `success` / `empty` / `error` | 스피너 → 카드 목록 / 빈 상태 / 에러+재시도 버튼 |
| 3 | 폼 `input` / `focusout` / `submit` | `formState.errors`, `touched`, `status` | 에러 메시지 표시/숨김, 테두리 빨강/초록, 버튼 "전송 중...", 성공 메시지 |
| 4 | 필터 버튼 `click` | `projectState.filter`: `'All'` → `'JavaScript'` 등 | 버튼 활성화 + 해당 언어 카드만 표시 |
| 5 | 햄버거 `click` | `navState.isMenuOpen`: `true` ↔ `false` | 메뉴·버튼에 `.active` 토글 (≡ ↔ ✕) |
| 6 | 창 `scroll` | `scrollState.isHeaderScrolled`, `isScrollTopVisible` | 헤더 `.scrolled`, 탑 버튼 `.show` 토글 |

> 💡 **React와의 연결**: React의 `const [theme, setTheme] = useState('light')`가 하는 일이 바로 ②~④입니다. React는 `setTheme`을 부르면 ④(렌더링)를 자동으로 해 주고, 여기서는 `setTheme` 안에서 `renderTheme()`을 **직접** 호출합니다. "DOM을 직접 고치지 말고, 상태를 바꾸면 화면은 상태를 따라간다"는 원칙이 같습니다.

---

## 8. 핵심 개념 설명

> 과제의 "~를 설명할 수 있다" 항목에 대한 답변입니다. 발표·면접 때 이 내용을 바탕으로 설명하세요.

### 8-1. HTML 시맨틱 태그를 왜 쓰는가, 어떤 기준으로 구조를 설계했는가

**왜 쓰는가**
1. **접근성**: 스크린 리더는 `<nav>`, `<main>`, `<footer>`를 "랜드마크"로 인식해 사용자가 바로 이동할 수 있게 해 줍니다. `<div>`는 아무 의미가 없어서 이런 이동이 불가능합니다.
2. **검색 엔진(SEO)**: 검색 엔진이 어느 부분이 본문(`main`)이고 어느 부분이 독립 콘텐츠(`article`)인지 파악할 수 있습니다.
3. **가독성·유지보수**: `<div class="nav">`보다 `<nav>`가 코드를 처음 보는 사람에게 역할을 바로 알려 줍니다.

**설계 기준** — "이 영역은 무슨 역할인가?"를 먼저 묻고 태그를 골랐습니다.

| 태그 | 사용 위치 | 선택 이유 |
|---|---|---|
| `<header>` | 상단 고정 바, 각 섹션 제목 묶음 | 소개·탐색용 머리 영역 |
| `<nav>` | 상단 메뉴 | 사이트의 **주요** 탐색 링크 묶음 (`aria-label="주요 메뉴"`) |
| `<main>` | Hero~Contact 전체 | 페이지의 고유 본문. 페이지당 **1개** |
| `<section>` | Hero, About, Skills, Projects, Contact | 주제별 묶음. **모든 section은 제목(`h1`/`h2`)을 가지고** `aria-labelledby`로 연결 |
| `<article>` | 프로젝트 카드, 기술 그룹 카드 | 떼어 내도 그 자체로 의미가 완결되는 독립 콘텐츠 |
| `<figure>` + `<figcaption>` | 프로필 사진 | 이미지와 그 설명을 한 묶음으로 |
| `<dl>`, `<dt>`, `<dd>` | About의 Name/Role/Email | "항목명–값" 쌍 데이터 |
| `<address>` | 푸터 연락처 | 작성자 연락처 정보 |
| `<time datetime>` | 프로젝트 업데이트 날짜 | 기계가 읽을 수 있는 날짜 |
| `<footer>` | 하단 | 저작권, 소셜 링크 |

제목 순서는 `h1`(Hero, 1개) → `h2`(섹션 제목) → `h3`(카드 제목)로 **건너뛰지 않게** 했습니다. `<div>`는 순수하게 레이아웃(감싸기)용으로만 사용했습니다.

### 8-2. Flexbox와 Grid의 차이, 언제 무엇을 선택하는가

| | Flexbox | Grid |
|---|---|---|
| 방향 | **1차원** (가로 한 줄 또는 세로 한 줄) | **2차원** (가로 + 세로 동시에) |
| 생각 방식 | 콘텐츠 → 바깥 (내용 크기에 맞춰 늘어나고 줄어듦) | 바깥 → 콘텐츠 (틀을 먼저 짜고 칸에 배치) |
| 잘 맞는 곳 | 네비게이션 바, 버튼 묶음, 아이콘+텍스트 정렬 | 카드 목록, 갤러리, 페이지 전체 레이아웃 |

**이 프로젝트에서의 선택**
- **네비게이션 → Flexbox**: 로고와 메뉴를 **한 줄**에 놓고 양 끝으로 보내면 되므로 `display: flex; justify-content: space-between; align-items: center;` 세 줄로 해결됩니다.
- **Projects 카드 → Grid**: 카드가 **행과 열**을 이루며 줄바꿈되어야 합니다.
  ```css
  grid-template-columns: repeat(auto-fit, minmax(min(280px, 100%), 1fr));
  ```
  - `minmax(280px, 1fr)`: 카드 하나는 최소 280px, 남는 공간은 균등 분배
  - `auto-fit`: 화면 폭에 280px 카드가 몇 개 들어가는지 **자동 계산** → 미디어 쿼리 없이 모바일 1열 / 태블릿 2열 / 데스크톱 3열
  - `min(280px, 100%)`: 320px처럼 아주 좁은 화면에서 카드가 화면 밖으로 넘치는 것을 방지
- **스킬 태그 목록 → Flexbox(`flex-wrap`)**: 길이가 제각각인 태그를 자연스럽게 흘려 배치할 때는 Flex가 적합합니다.

### 8-3. `querySelector`로 DOM을 선택하고 `addEventListener`로 이벤트를 연결하는 흐름

```js
// ① 선택: CSS 선택자 문법으로 요소를 찾는다 (#id, .class, 태그, 속성 모두 가능)
const toggleButton = document.querySelector('#theme-toggle');          // 첫 번째 1개 (없으면 null)
const anchorLinks = document.querySelectorAll('a[href^="#"]');        // 전부 (NodeList)

// ② 연결: "이 요소에서 이 이벤트가 일어나면 이 함수를 실행해" 라고 등록한다
toggleButton.addEventListener('click', () => { /* ③ 실행할 일 */ });

// 여러 개면 forEach로 하나씩 연결
anchorLinks.forEach((link) => {
  link.addEventListener('click', (event) => {
    event.preventDefault();  // 브라우저 기본 동작(순간 이동) 취소
  });
});
```

- `onclick="..."`을 HTML에 쓰지 않는 이유: HTML(구조)과 JS(동작)가 섞이고, 한 요소에 핸들러를 하나만 달 수 있기 때문입니다. `addEventListener`는 여러 개를 등록할 수 있고 역할이 분리됩니다.
- **이벤트 위임**: 필터 버튼과 재시도 버튼은 `innerHTML`로 **나중에 새로 생기는** 요소라 미리 이벤트를 달 수 없습니다. 그래서 항상 존재하는 **부모**(`#project-filters`)에 한 번만 연결하고, `event.target.closest('.filter-btn')`로 실제 클릭된 버튼을 찾았습니다.

### 8-4. 화살표 함수, 구조분해 할당, 배열 메서드(map/filter)는 왜 필요하고 어떻게 쓰는가

**화살표 함수** — 짧게 쓰고, 콜백에 넘기기 좋습니다.
```js
// 기존
const formatDate = function (dateString) { return new Date(dateString).toLocaleDateString('ko-KR'); };
// 화살표 함수: 한 줄이면 { return } 생략 가능
const formatDate = (dateString) => new Date(dateString).toLocaleDateString('ko-KR');
```

**구조분해 할당** — 객체/배열에서 필요한 값만 꺼내 **변수로 바로** 만듭니다. GitHub API 응답처럼 속성이 수십 개인 객체에서 특히 유용합니다.
```js
// 객체: 필요한 속성만 꺼내고, 이름이 긴 것은 새 이름으로(html_url → htmlUrl)
const { name, description, html_url: htmlUrl, stargazers_count: stars } = repo;
// 이벤트 객체에서 꺼내기
const { name, value } = event.target;
// 배열: [키, 값] 쌍을 꺼내기
Object.entries(values).map(([field, value]) => [field, formValidators[field](value)]);
```

**map / filter / forEach** — `for`문으로 인덱스를 관리하지 않고 "무엇을 할지"만 적습니다. `map`·`filter`는 **원본을 바꾸지 않고 새 배열을 돌려주기** 때문에, 상태를 안전하게 다룰 수 있습니다. (React에서 목록을 그릴 때 `map`을 쓰는 이유이기도 합니다.)
```js
repos.filter(({ fork }) => !fork);                    // filter: 조건에 맞는 것만 남김 (포크 저장소 제외)
filteredRepos.map(createProjectCard).join('');        // map: 데이터 배열 → HTML 문자열 배열 → 하나로 합치기
revealElements.forEach((element) => observer.observe(element)); // forEach: 돌려받을 값 없이 각각 실행
```

### 8-5. `fetch`와 `async/await`로 비동기 데이터를 가져오고, 상태를 UI로 표현한 방법

```js
const fetchProjects = async () => {
  setProjectState({ status: 'loading' });                  // ① 요청 전: 로딩 UI
  try {
    const response = await fetch(GITHUB_API_URL);          // ② 응답이 올 때까지 기다림
    if (response.status === 403) throw new Error('요청 한도 초과');  // ③ fetch는 403/404를 에러로 보지 않으므로 직접 검사
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    const data = await response.json();                    // ④ 본문(JSON) 해석도 비동기
    setProjectState({ status: data.length ? 'success' : 'empty', repos: data }); // ⑤ 성공 or 빈 상태
  } catch (error) {
    setProjectState({ status: 'error', errorMessage: error.message });          // ⑥ 실패
  }
};
```

- **`async/await`를 쓰는 이유**: `.then().then().catch()` 체인 대신 위에서 아래로 읽히는 **동기 코드처럼** 쓸 수 있고, 에러 처리를 익숙한 `try/catch`로 할 수 있습니다.
- **주의점**: `fetch`는 **네트워크 자체가 실패할 때만** reject합니다. 403(레이트 리밋), 404는 "응답은 왔다"고 보기 때문에 `response.ok`/`response.status`를 직접 확인하고 `throw`해야 `catch`로 넘어갑니다.
- **UI 표현**: `status` 값 하나로 화면 전체를 결정합니다.

| `status` | 화면 |
|---|---|
| `loading` | 회전 스피너 + "로딩 중..." |
| `success` | 언어 필터 버튼 + 카드 Grid |
| `empty` | 📭 "표시할 프로젝트가 없습니다" (필터 결과가 0개일 때도) |
| `error` | ⚠️ "프로젝트를 불러올 수 없습니다" + 원인 + **다시 시도** 버튼 |

### 8-6. "하나의 기능"에서 이벤트 → 상태 변경 → DOM 업데이트가 어떻게 연결되는가

**다크 모드**를 예로 들면:

```js
// [상태] 화면이 "무엇이어야 하는지"를 담은 데이터
const themeState = { theme: 'light' };

// [렌더링] 상태를 읽어서 DOM에 반영만 한다 (스스로 판단하지 않음)
const renderTheme = () => {
  const { theme } = themeState;
  document.documentElement.setAttribute('data-theme', theme);
  document.querySelector('.theme-toggle__icon').textContent = theme === 'dark' ? '☀️' : '🌙';
};

// [상태 변경] 상태를 바꾸고 → 저장하고 → 렌더링을 부른다
const setTheme = (nextTheme) => {
  themeState.theme = nextTheme;
  localStorage.setItem('portfolio-theme', nextTheme);
  renderTheme();
};

// [이벤트] 사용자는 "상태를 바꿔 달라"고 요청할 뿐
toggleButton.addEventListener('click', () => {
  setTheme(themeState.theme === 'dark' ? 'light' : 'dark');
});
```

이렇게 나누면 좋은 점:
1. **진실은 하나**: "지금 다크 모드인가?"를 알고 싶으면 DOM을 뒤지지 않고 `themeState.theme`만 보면 됩니다.
2. **어디서 바꿔도 화면이 같다**: 버튼 클릭이든, 새로고침 후 `localStorage` 복원이든, 시스템 설정 변경이든 모두 `setTheme()` 한 곳을 거치므로 화면이 항상 일관됩니다.
3. **React로 그대로 이어진다**: `themeState` + `setTheme` = `useState`, `renderTheme` = 컴포넌트의 `return (JSX)`.

---

# Part 2. 단계별 개발 가이드

> 아래 Step을 **순서대로** 진행하세요. 각 Step의 코드는 **전체를 복사해서** 붙여 넣으면 됩니다. 각 Step 끝의 ✅ 확인 항목을 통과한 뒤 다음으로 넘어가세요.

## Step 0. 준비물

| 준비물 | 설명 |
|---|---|
| Chrome (최신) | 과제 기준 브라우저 |
| [VS Code](https://code.visualstudio.com/) | 코드 에디터 |
| VS Code 확장 **Live Server** (Ritwick Dey) | 저장하면 브라우저가 자동 새로고침되는 로컬 서버. 확장 탭에서 `Live Server` 검색 → 설치 |
| [Git](https://git-scm.com/) | 터미널에서 `git --version`으로 설치 확인 |
| GitHub 부계정 **brzslv** | 배포용 계정 (본 계정 사용 불가) |
| 프로필 사진 1장 | 정사각형 권장 (400×400px 이상, `.jpg`) |

> 💡 HTML 파일을 더블클릭(`file://`)으로 열어도 대부분 동작하지만, 실제 배포 환경과 같게 테스트하려면 **반드시 Live Server(`http://127.0.0.1:5500`)로 여세요.**

---

## Step 1. 폴더 만들기

원하는 위치에 `portfolio` 폴더를 만들고 VS Code로 엽니다. (VS Code → 파일 → 폴더 열기)

VS Code 터미널(`` Ctrl + ` ``)에서:

**Windows (PowerShell)**
```powershell
mkdir css, js, images, images/screenshots
ni index.html, css/style.css, js/theme.js, js/navigation.js, js/scroll.js, js/typing.js, js/projects.js, js/form.js, js/main.js
```

**macOS / Linux / Git Bash**
```bash
mkdir -p css js images/screenshots
touch index.html css/style.css js/{theme,navigation,scroll,typing,projects,form,main}.js
```

✅ **확인**: VS Code 탐색기에 [5. 폴더 구조](#5-폴더-구조)와 같은 파일들이 보인다. (`README.md`는 이 문서를 그대로 넣으면 됩니다.)

---

## Step 2. 이미지 준비

### 2-1. 로고 — `images/logo-mark.svg` (새 파일)

```xml
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" width="64" height="64">
  <rect width="64" height="64" rx="16" fill="#0470fc"/>
  <path fill="#ffffff" fill-rule="evenodd" d="M20 16h11c10 0 17 6.6 17 16s-7 16-17 16H20V16zm8 7v18h3c5.4 0 9-3.6 9-9s-3.6-9-9-9h-3z"/>
</svg>
```

### 2-2. 메일 아이콘 — `images/icon-mail.svg` (새 파일)

```xml
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="#0470fc" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
  <rect x="3" y="5" width="18" height="14" rx="2"/>
  <path d="m3 7 9 6 9-6"/>
</svg>
```

### 2-3. 프로필 사진 — `images/profile.jpg`

✏️ **[직접 입력]** 본인 프로필 사진을 `images/profile.jpg`라는 **정확한 이름(소문자, 확장자 `.jpg`)** 으로 저장하세요.

- 정사각형이 아니어도 CSS(`aspect-ratio: 1/1; object-fit: cover`)가 정사각형으로 잘라 줍니다.
- `.png`라면 이름을 바꾸지 말고 HTML의 `src="images/profile.jpg"`를 `profile.png`로 수정하세요.
- ⚠️ GitHub Pages는 **대소문자를 구분**합니다. `Profile.JPG`로 저장하면 로컬에선 보여도 배포 후엔 깨집니다.

> 기술 스택 아이콘(HTML5, CSS3 등)은 [Devicon](https://devicon.dev/) CDN 이미지를 사용하므로 따로 다운로드하지 않아도 됩니다.

✅ **확인**: `images` 폴더에 `logo-mark.svg`, `icon-mail.svg`, `profile.jpg` 3개가 있다. `logo-mark.svg`를 Chrome으로 드래그하면 파란 사각형에 흰 "D"가 보인다.

---

## Step 3. HTML 작성 (`index.html`)

아래 코드를 `index.html`에 **전체** 붙여 넣습니다.

```html
<!DOCTYPE html>
<html lang="ko">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <meta name="description" content="HTML, CSS, JavaScript로 만든 김동은의 반응형 포트폴리오 웹사이트">
  <title>김동은 | Frontend Portfolio</title>

  <!-- 파비콘: 로고 이미지를 그대로 사용 -->
  <link rel="icon" href="images/logo-mark.svg" type="image/svg+xml">

  <!-- 웹폰트: Pretendard (코디세이 사이트처럼 굵고 깔끔한 한글 폰트) -->
  <link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/static/pretendard.min.css">

  <!-- 외부 스타일시트 연결 -->
  <link rel="stylesheet" href="css/style.css">

  <!-- 외부 자바스크립트 연결: defer → HTML을 끝까지 읽은 뒤, 적힌 순서대로 실행 -->
  <script src="js/theme.js" defer></script>
  <script src="js/navigation.js" defer></script>
  <script src="js/scroll.js" defer></script>
  <script src="js/typing.js" defer></script>
  <script src="js/projects.js" defer></script>
  <script src="js/form.js" defer></script>
  <script src="js/main.js" defer></script>
</head>
<body>
  <!-- 키보드 사용자를 위한 본문 바로가기 (코디세이 사이트의 #skip 메뉴 참고) -->
  <a class="skip-link" href="#main">본문 바로가기</a>

  <!-- ==================== Header & Navigation ==================== -->
  <header class="header" id="header">
    <nav class="nav" aria-label="주요 메뉴">
      <!-- 로고 (왼쪽) -->
      <a class="nav__logo" href="#hero">
        <img src="images/logo-mark.svg" alt="김동은 로고" width="32" height="32">
        <span class="nav__logo-text">김동은</span>
      </a>

      <!-- 메뉴 + 버튼들 (오른쪽) -->
      <div class="nav__right">
        <ul class="nav__menu" id="nav-menu">
          <li><a class="nav__link" href="#about">About</a></li>
          <li><a class="nav__link" href="#skills">Skills</a></li>
          <li><a class="nav__link" href="#projects">Projects</a></li>
          <li><a class="nav__link" href="#contact">Contact</a></li>
        </ul>

        <button type="button" class="theme-toggle" id="theme-toggle" aria-label="다크 모드로 전환">
          <span class="theme-toggle__icon" aria-hidden="true">🌙</span>
        </button>

        <button type="button" class="hamburger" id="hamburger" aria-label="메뉴 열기" aria-expanded="false" aria-controls="nav-menu">
          <span class="hamburger__bar"></span>
          <span class="hamburger__bar"></span>
          <span class="hamburger__bar"></span>
        </button>
      </div>
    </nav>
  </header>

  <main id="main" tabindex="-1">
    <!-- ==================== Hero ==================== -->
    <section class="hero" id="hero" aria-labelledby="hero-title">
      <div class="container hero__inner">
        <p class="hero__eyebrow">FRONTEND DEVELOPER PORTFOLIO</p>
        <h1 class="hero__title" id="hero-title">
          안녕하세요,<br>
          저는 <span class="hero__highlight">김동은</span>입니다.
        </h1>
        <p class="hero__typing-line">
          <span class="sr-only">프론트엔드 개발자</span>
          <span class="hero__typing" id="typing-text" aria-hidden="true"></span><span class="hero__cursor" aria-hidden="true">|</span>
        </p>
        <!-- ✏️ 한 줄 소개를 본인 문장으로 바꿔도 됩니다 -->
        <p class="hero__desc">이벤트 → 상태 → 렌더링의 흐름을 이해하며, 사용자에게 편안한 화면을 만드는 개발자를 목표로 하고 있습니다.</p>
        <div class="hero__actions">
          <a class="btn btn--primary" href="#projects">프로젝트 보기</a>
          <a class="btn btn--outline" href="#contact">연락하기</a>
        </div>
      </div>
      <a class="hero__scroll" href="#about" aria-label="About 섹션으로 이동">SCROLL</a>
    </section>

    <!-- ==================== About ==================== -->
    <section class="section about" id="about" aria-labelledby="about-title">
      <div class="container">
        <header class="section__header reveal">
          <p class="section__eyebrow">ABOUT ME</p>
          <h2 class="section__title" id="about-title">저를 소개합니다</h2>
        </header>

        <div class="about__content">
          <figure class="about__figure reveal">
            <img class="about__image" src="images/profile.jpg" alt="김동은 프로필 사진" width="400" height="400" loading="lazy">
            <figcaption class="about__caption">김동은 · Frontend Developer</figcaption>
          </figure>

          <div class="about__text reveal">
            <!-- ✏️ 자기소개 문장을 본인 이야기로 수정하세요 -->
            <p class="about__lead">작은 기능 하나도 "왜 이렇게 동작하는지" 설명할 수 있는 개발자가 되고 싶습니다.</p>
            <p>코디세이에서 HTML, CSS, JavaScript의 기초부터 차근차근 학습하고 있습니다. 이 포트폴리오는 프레임워크 없이 순수 JavaScript만으로 DOM 조작, 이벤트 처리, 비동기 통신을 직접 구현하며 React의 상태-렌더링 흐름을 이해하기 위해 만들었습니다.</p>
            <p>동료와 함께 배우고, 배운 것을 기록하며 성장하는 과정을 즐깁니다.</p>

            <dl class="about__info">
              <div class="about__info-item">
                <dt>Name</dt>
                <dd>김동은</dd>
              </div>
              <div class="about__info-item">
                <dt>Role</dt>
                <dd>Frontend Developer</dd>
              </div>
              <div class="about__info-item">
                <dt>Education</dt>
                <dd>Codyssey AI·SW 과정</dd>
              </div>
              <div class="about__info-item">
                <dt>Email</dt>
                <dd>dongen9222@gmail.com</dd>
              </div>
            </dl>
          </div>
        </div>
      </div>
    </section>

    <!-- ==================== Skills ==================== -->
    <section class="section section--alt skills" id="skills" aria-labelledby="skills-title">
      <div class="container">
        <header class="section__header reveal">
          <p class="section__eyebrow">SKILLS</p>
          <h2 class="section__title" id="skills-title">기술 스택</h2>
          <p class="section__desc">직접 사용해 본 기술과 학습 중인 기술입니다.</p>
        </header>

        <div class="skills__groups">
          <article class="skill-group reveal">
            <h3 class="skill-group__title">Frontend</h3>
            <ul class="skill-list">
              <li class="skill-item">
                <img src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/html5/html5-original.svg" alt="HTML5 아이콘" width="24" height="24">
                <span>HTML5</span>
              </li>
              <li class="skill-item">
                <img src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/css3/css3-original.svg" alt="CSS3 아이콘" width="24" height="24">
                <span>CSS3</span>
              </li>
              <li class="skill-item">
                <img src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/javascript/javascript-original.svg" alt="JavaScript 아이콘" width="24" height="24">
                <span>JavaScript (ES6+)</span>
              </li>
            </ul>
          </article>

          <article class="skill-group reveal">
            <h3 class="skill-group__title">Tools</h3>
            <ul class="skill-list">
              <li class="skill-item">
                <img src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/git/git-original.svg" alt="Git 아이콘" width="24" height="24">
                <span>Git</span>
              </li>
              <li class="skill-item">
                <img class="icon-invert-dark" src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/github/github-original.svg" alt="GitHub 아이콘" width="24" height="24">
                <span>GitHub</span>
              </li>
              <li class="skill-item">
                <img src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/vscode/vscode-original.svg" alt="VS Code 아이콘" width="24" height="24">
                <span>VS Code</span>
              </li>
            </ul>
          </article>

          <article class="skill-group reveal">
            <h3 class="skill-group__title">Learning</h3>
            <ul class="skill-list">
              <li class="skill-item">
                <img src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/react/react-original.svg" alt="React 아이콘" width="24" height="24">
                <span>React</span>
              </li>
              <li class="skill-item">
                <img src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/figma/figma-original.svg" alt="Figma 아이콘" width="24" height="24">
                <span>Figma</span>
              </li>
            </ul>
          </article>
        </div>
      </div>
    </section>

    <!-- ==================== Projects ==================== -->
    <section class="section projects" id="projects" aria-labelledby="projects-title">
      <div class="container">
        <header class="section__header reveal">
          <p class="section__eyebrow">PROJECTS</p>
          <h2 class="section__title" id="projects-title">프로젝트</h2>
          <p class="section__desc">GitHub API로 저장소 목록을 실시간으로 불러옵니다.</p>
        </header>

        <!-- JS가 언어별 필터 버튼을 채워 넣는 곳 -->
        <div class="projects__filters is-hidden" id="project-filters" role="group" aria-label="언어별 프로젝트 필터"></div>

        <!-- JS가 로딩 / 에러 / 빈 상태 메시지를 채워 넣는 곳 -->
        <div class="projects__status" id="projects-status" aria-live="polite"></div>

        <!-- JS가 프로젝트 카드를 채워 넣는 곳 -->
        <div class="projects__grid is-hidden" id="projects-grid"></div>
      </div>
    </section>

    <!-- ==================== Contact ==================== -->
    <section class="section section--alt contact" id="contact" aria-labelledby="contact-title">
      <div class="container">
        <header class="section__header reveal">
          <p class="section__eyebrow">CONTACT</p>
          <h2 class="section__title" id="contact-title">함께 이야기해요</h2>
          <p class="section__desc">궁금한 점이나 제안이 있다면 아래 폼으로 편하게 남겨 주세요.</p>
        </header>

        <div class="contact__content">
          <div class="contact__info reveal">
            <h3 class="contact__info-title">언제든 편하게 연락 주세요</h3>
            <p class="contact__info-desc">협업 제안, 피드백, 질문 모두 환영합니다. 확인하는 대로 답장드릴게요.</p>
            <ul class="contact__list">
              <li class="contact__item">
                <img src="images/icon-mail.svg" alt="이메일 아이콘" width="24" height="24">
                <div>
                  <p class="contact__item-label">Email</p>
                  <a class="contact__item-value" href="mailto:dongen9222@gmail.com">dongen9222@gmail.com</a>
                </div>
              </li>
              <li class="contact__item">
                <img class="icon-invert-dark" src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/github/github-original.svg" alt="GitHub 아이콘" width="24" height="24">
                <div>
                  <p class="contact__item-label">GitHub</p>
                  <a class="contact__item-value" href="https://github.com/김동은" target="_blank" rel="noopener noreferrer">github.com/김동은</a>
                </div>
              </li>
            </ul>
          </div>

          <!-- novalidate: 브라우저 기본 검증 말풍선을 끄고, JS로 직접 검증한다 -->
          <form class="contact-form reveal" id="contact-form" novalidate>
            <div class="form-group">
              <label class="form-label" for="name">이름 <span class="form-required" aria-hidden="true">*</span></label>
              <input class="form-input" type="text" id="name" name="name" placeholder="홍길동" autocomplete="name" aria-describedby="name-error">
              <p class="form-error" id="name-error"></p>
            </div>

            <div class="form-group">
              <label class="form-label" for="email">이메일 <span class="form-required" aria-hidden="true">*</span></label>
              <input class="form-input" type="email" id="email" name="email" placeholder="name@example.com" autocomplete="email" aria-describedby="email-error">
              <p class="form-error" id="email-error"></p>
            </div>

            <div class="form-group">
              <label class="form-label" for="message">메시지 <span class="form-required" aria-hidden="true">*</span></label>
              <textarea class="form-input form-textarea" id="message" name="message" rows="6" placeholder="문의하실 내용을 10자 이상 입력해 주세요." aria-describedby="message-error"></textarea>
              <p class="form-error" id="message-error"></p>
            </div>

            <button type="submit" class="btn btn--primary btn--block" id="submit-btn">메시지 보내기</button>
            <p class="form-result is-hidden" id="form-result" role="status"></p>
          </form>
        </div>
      </div>
    </section>
  </main>

  <!-- ==================== Footer ==================== -->
  <footer class="footer">
    <div class="container footer__inner">
      <div class="footer__left">
        <a class="footer__logo" href="#hero">
          <img src="images/logo-mark.svg" alt="김동은 로고" width="28" height="28">
          <span>김동은</span>
        </a>
        <address class="footer__address">
          <ul class="footer__addr-list">
            <li><span class="footer__label">Email</span><a href="mailto:dongen9222@gmail.com">dongen9222@gmail.com</a></li>
            <li><span class="footer__label">GitHub</span><a href="https://github.com/김동은" target="_blank" rel="noopener noreferrer">github.com/김동은</a></li>
          </ul>
        </address>
        <p class="footer__copyright">Copyright © <span id="current-year">2026</span> 김동은. All rights reserved.</p>
      </div>

      <ul class="footer__social" aria-label="소셜 링크">
        <li>
          <a class="footer__social-link" href="https://github.com/김동은" target="_blank" rel="noopener noreferrer">
            <img class="footer__social-icon--github" src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/github/github-original.svg" alt="GitHub 프로필" width="22" height="22">
          </a>
        </li>
        <li>
          <a class="footer__social-link" href="mailto:dongen9222@gmail.com">
            <img src="images/icon-mail.svg" alt="이메일 보내기" width="22" height="22">
          </a>
        </li>
      </ul>
    </div>
  </footer>

  <!-- 스크롤 탑 버튼 -->
  <button type="button" class="scroll-top" id="scroll-top" aria-label="페이지 맨 위로 이동">↑</button>
</body>
</html>
```

### 3-1. ✏️ [직접 입력] 내 정보로 바꾸기

| 바꿀 곳 | 찾을 텍스트 | 방법 |
|---|---|---|
| 이메일 (5곳) | `dongen9222@gmail.com` | VS Code `Ctrl + Shift + H`(전체 바꾸기)로 본인 이메일로 한 번에 변경 |
| 자기소개 | About 섹션 `✏️` 주석 아래 `<p>` 3개 | 나의 이야기로 수정 |
| 한 줄 소개 | Hero 섹션 `hero__desc` | 수정 |
| About 정보 | `<dl class="about__info">` 안의 `<dd>` | 수정 |
| 기술 스택 | Skills 섹션 `<li class="skill-item">` | 아이콘 주소는 [devicon.dev](https://devicon.dev/)에서 `icons/이름/이름-original.svg` 형식으로 찾기. **`alt`는 꼭 함께 작성** |

### 3-2. 💡 구조 설명

```
body
├── a.skip-link                 본문 바로가기 (Tab 키를 누르면 나타남)
├── header#header               상단 고정 바
│   └── nav.nav                 Flexbox: [로고] ←space-between→ [메뉴 · 테마 · 햄버거]
├── main#main
│   ├── section#hero            h1 + 타이핑 + CTA 버튼 2개
│   ├── section#about           figure(프로필) + 소개글 + dl
│   ├── section#skills          article × 3 (기술 그룹)
│   ├── section#projects        #project-filters / #projects-status / #projects-grid ← JS가 채움
│   └── section#contact         연락처 + form (label for ↔ input id)
├── footer                      로고 · address · 저작권 · 소셜 링크
└── button#scroll-top           스크롤 탑 버튼
```

- Projects 섹션의 세 `div`는 **비어 있습니다.** JS(Step 9)가 상태에 따라 내용을 채웁니다.
- 폼의 `novalidate`는 브라우저 기본 말풍선을 끄고, 우리가 만든 에러 메시지(`p.form-error`)를 쓰기 위한 것입니다.
- 폼 에러 문단은 `aria-describedby`로 입력칸과 연결되어 스크린 리더가 에러를 함께 읽습니다.
- 등장 애니메이션 대상에는 `class="reveal"`이 붙어 있습니다.

✅ **확인** (VS Code에서 `index.html` 우클릭 → **Open with Live Server**)
- [ ] 스타일 없는 하얀 페이지에 모든 텍스트·이미지가 위에서 아래로 나열된다.
- [ ] 프로필 사진과 로고가 깨지지 않고 보인다.
- [ ] 개발자 도구(F12) → Console에 `initTheme is not defined` 같은 에러가 보이는 것은 **정상**입니다. (JS 파일이 아직 비어 있음 → Step 11에서 해결)

---

## Step 4. CSS 작성 (`css/style.css`)

CSS는 15개 블록으로 나눠져 있습니다. **4-1부터 순서대로 `style.css` 맨 아래에 이어 붙이세요.** (모두 붙이면 하나의 완성된 파일이 됩니다.)

> 💡 **모바일 퍼스트**: 4-1 ~ 4-13은 모두 **모바일 화면 기준**으로 작성하고, 4-14(태블릿)·4-15(데스크톱)에서 `min-width` 미디어 쿼리로 **커진 화면만 덮어씁니다.**

### 4-1. 디자인 토큰 (`:root` 변수)

```css
/* [4-1] 디자인 토큰 (라이트 모드 기본값) ------------------------------- */
/* 색상·폰트·간격을 변수로 한 곳에서 관리한다.
   다크 모드는 아래 [data-theme="dark"]에서 "값만" 바꿔 끼운다. */
:root {
  /* 색상 - 코디세이 브랜드 블루(#0470fc / #004099) */
  --color-primary: #0470fc;
  --color-primary-hover: #004099;
  --color-primary-soft: rgba(4, 112, 252, 0.1);
  --color-on-primary: #ffffff;
  --color-bg: #ffffff;
  --color-bg-alt: #f5f7fb;
  --color-surface: #ffffff;
  --color-text: #111318;
  --color-text-muted: #5b6270;
  --color-border: #e2e6ee;
  --color-header-scrolled: rgba(255, 255, 255, 0.92);
  --color-error: #e5484d;
  --color-success: #12a150;
  --color-footer-bg: #0b0d12;
  --color-footer-text: #a2a9b6;
  --hero-glow: rgba(4, 112, 252, 0.18);

  /* 그림자 */
  --shadow-card: 0 4px 16px rgba(17, 19, 24, 0.08);
  --shadow-card-hover: 0 16px 32px rgba(4, 112, 252, 0.2);

  /* 폰트 */
  --font-base: "Pretendard", -apple-system, BlinkMacSystemFont, "Apple SD Gothic Neo", "Malgun Gothic", sans-serif;
  --fs-xs: 0.75rem;
  --fs-sm: 0.875rem;
  --fs-md: 1rem;
  --fs-lg: 1.125rem;
  --fs-xl: 1.5rem;
  --fs-2xl: 2rem;
  --fs-hero: 2.25rem;
  --fw-regular: 400;
  --fw-medium: 500;
  --fw-bold: 700;
  --fw-black: 800;
  --lh-base: 1.6;

  /* 간격 */
  --space-1: 0.25rem;
  --space-2: 0.5rem;
  --space-3: 0.75rem;
  --space-4: 1rem;
  --space-5: 1.5rem;
  --space-6: 2rem;
  --space-7: 3rem;
  --space-8: 4rem;
  --space-9: 6rem;

  /* 기타 */
  --radius-sm: 8px;
  --radius-md: 12px;
  --radius-lg: 20px;
  --radius-full: 999px;
  --header-height: 64px;
  --container-width: 1200px;
  --transition: 0.3s ease;
}
```

> 💡 코디세이의 메인 블루 `#0470fc`, 보조 블루 `#004099`를 그대로 사용했습니다. 색상을 바꾸고 싶다면 **이 블록의 값만** 바꾸면 사이트 전체가 바뀝니다.

### 4-2. 다크 모드 변수 (`[data-theme="dark"]`)

```css
/* [4-2] 다크 모드 변수 ------------------------------------------------ */
/* <html data-theme="dark">가 되면 아래 값이 :root 값을 덮어쓴다. */
[data-theme="dark"] {
  --color-bg: #000000;
  --color-bg-alt: #0b0d12;
  --color-surface: #14171e;
  --color-text: #ffffff;
  --color-text-muted: #a2a9b6;
  --color-border: #262b36;
  --color-header-scrolled: rgba(0, 0, 0, 0.85);
  --color-primary-soft: rgba(4, 112, 252, 0.2);
  --color-footer-bg: #000000;
  --hero-glow: rgba(4, 112, 252, 0.35);
  --shadow-card: 0 4px 16px rgba(0, 0, 0, 0.5);
  --shadow-card-hover: 0 16px 32px rgba(4, 112, 252, 0.35);
}
```

> 💡 다크 모드용 **스타일을 새로 쓰지 않고 변수 값만 바꿉니다.** 그래서 다른 모든 CSS는 `var(--color-bg)`처럼 변수만 쓰면 라이트/다크가 자동으로 대응됩니다.

### 4-3. 리셋 & 공통

```css
/* [4-3] 리셋 & 공통 ------------------------------------------------- */
*,
*::before,
*::after {
  box-sizing: border-box;
  margin: 0;
  padding: 0;
}

html {
  scroll-behavior: smooth;
}

body {
  font-family: var(--font-base);
  font-size: var(--fs-md);
  line-height: var(--lh-base);
  color: var(--color-text);
  background-color: var(--color-bg);
  word-break: keep-all;
  transition: background-color var(--transition), color var(--transition);
}

img {
  display: block;
  max-width: 100%;
  height: auto;
}

a {
  color: inherit;
  text-decoration: none;
}

ul {
  list-style: none;
}

button,
input,
textarea {
  font: inherit;
  color: inherit;
}

button {
  background: none;
  border: none;
  cursor: pointer;
}

:focus-visible {
  outline: 3px solid var(--color-primary);
  outline-offset: 2px;
}

/* 화면에는 숨기고 스크린 리더에만 읽히게 하는 클래스 */
.sr-only {
  position: absolute;
  width: 1px;
  height: 1px;
  padding: 0;
  margin: -1px;
  overflow: hidden;
  clip: rect(0, 0, 0, 0);
  white-space: nowrap;
  border: 0;
}

/* JS에서 classList로 붙였다 뗐다 하는 "숨김" 클래스 */
.is-hidden {
  display: none !important;
}

.skip-link {
  position: absolute;
  top: -100px;
  left: var(--space-4);
  z-index: 200;
  padding: var(--space-2) var(--space-4);
  border-radius: var(--radius-sm);
  background-color: var(--color-primary);
  color: var(--color-on-primary);
  font-weight: var(--fw-bold);
}

.skip-link:focus {
  top: var(--space-4);
}

.container {
  width: 100%;
  max-width: var(--container-width);
  margin: 0 auto;
  padding: 0 var(--space-5);
}

.section {
  padding: var(--space-8) 0;
}

/* 고정 헤더에 섹션 제목이 가려지지 않도록 스크롤 위치를 헤더 높이만큼 내린다 */
section[id] {
  scroll-margin-top: var(--header-height);
}

.section--alt {
  background-color: var(--color-bg-alt);
}

.section__header {
  margin-bottom: var(--space-7);
  text-align: center;
}

.section__eyebrow {
  margin-bottom: var(--space-2);
  color: var(--color-primary);
  font-size: var(--fs-sm);
  font-weight: var(--fw-bold);
  letter-spacing: 0.15em;
}

.section__title {
  font-size: var(--fs-2xl);
  font-weight: var(--fw-black);
  line-height: 1.3;
}

.section__desc {
  margin-top: var(--space-3);
  color: var(--color-text-muted);
}
```

### 4-4. 버튼 (hover + transition)

```css
/* [4-4] 버튼 -------------------------------------------------------- */
.btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: var(--space-2);
  padding: var(--space-3) var(--space-6);
  border: 2px solid transparent;
  border-radius: var(--radius-full);
  font-weight: var(--fw-bold);
  transition: background-color var(--transition), color var(--transition),
    border-color var(--transition), transform var(--transition), box-shadow var(--transition);
}

.btn:hover {
  transform: translateY(-2px);
}

.btn--primary {
  background-color: var(--color-primary);
  color: var(--color-on-primary);
}

.btn--primary:hover {
  background-color: var(--color-primary-hover);
  box-shadow: 0 8px 20px rgba(4, 112, 252, 0.35);
}

.btn--outline {
  border-color: var(--color-text);
  color: var(--color-text);
}

.btn--outline:hover {
  background-color: var(--color-text);
  color: var(--color-bg);
}

.btn--block {
  width: 100%;
}

.btn:disabled {
  opacity: 0.6;
  cursor: not-allowed;
  transform: none;
  box-shadow: none;
}
```

### 4-5. 헤더 & 네비게이션 (Flexbox)

```css
/* [4-5] 헤더 & 네비게이션 (Flexbox) ------------------------------------ */
.header {
  position: fixed;
  top: 0;
  left: 0;
  z-index: 100;
  width: 100%;
  background-color: transparent;
  transition: background-color var(--transition), box-shadow var(--transition);
}

/* JS: 스크롤 60px 이상이면 .scrolled가 붙는다 */
.header.scrolled {
  background-color: var(--color-header-scrolled);
  box-shadow: 0 1px 0 var(--color-border);
  backdrop-filter: blur(10px);
}

/* 로고 왼쪽, 메뉴 오른쪽: Flexbox + space-between */
.nav {
  display: flex;
  justify-content: space-between;
  align-items: center;
  max-width: var(--container-width);
  height: var(--header-height);
  margin: 0 auto;
  padding: 0 var(--space-5);
}

.nav__logo {
  display: flex;
  align-items: center;
  gap: var(--space-2);
  font-size: var(--fs-lg);
  font-weight: var(--fw-black);
}

.nav__logo img {
  width: 32px;
  height: 32px;
}

.nav__right {
  display: flex;
  align-items: center;
  gap: var(--space-2);
}

/* 모바일: 메뉴를 숨겨 두었다가 .active가 붙으면 펼친다 */
.nav__menu {
  position: absolute;
  top: var(--header-height);
  left: 0;
  display: flex;
  flex-direction: column;
  width: 100%;
  padding: var(--space-2) 0;
  background-color: var(--color-bg);
  border-bottom: 1px solid var(--color-border);
  box-shadow: 0 12px 24px rgba(0, 0, 0, 0.12);
  opacity: 0;
  visibility: hidden;
  transform: translateY(-10px);
  transition: opacity var(--transition), transform var(--transition), visibility var(--transition);
}

.nav__menu.active {
  opacity: 1;
  visibility: visible;
  transform: translateY(0);
}

.nav__link {
  display: block;
  padding: var(--space-3) var(--space-5);
  font-weight: var(--fw-medium);
  transition: color var(--transition), background-color var(--transition);
}

.nav__link:hover {
  color: var(--color-primary);
  background-color: var(--color-primary-soft);
}

.theme-toggle {
  display: grid;
  place-items: center;
  width: 40px;
  height: 40px;
  border: 1px solid var(--color-border);
  border-radius: var(--radius-full);
  font-size: var(--fs-lg);
  transition: border-color var(--transition), transform var(--transition);
}

.theme-toggle:hover {
  border-color: var(--color-primary);
  transform: rotate(20deg);
}

.hamburger {
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  gap: 5px;
  width: 40px;
  height: 40px;
}

.hamburger__bar {
  width: 22px;
  height: 2px;
  border-radius: 2px;
  background-color: var(--color-text);
  transition: transform var(--transition), opacity var(--transition);
}

/* 햄버거 → X 모양 (막대 높이 2px + 간격 5px = 7px 이동) */
.hamburger.active .hamburger__bar:nth-child(1) {
  transform: translateY(7px) rotate(45deg);
}

.hamburger.active .hamburger__bar:nth-child(2) {
  opacity: 0;
}

.hamburger.active .hamburger__bar:nth-child(3) {
  transform: translateY(-7px) rotate(-45deg);
}
```

### 4-6. Hero

```css
/* [4-6] Hero ------------------------------------------------------- */
.hero {
  position: relative;
  display: flex;
  align-items: center;
  min-height: 100vh;
  min-height: 100svh;
  padding: calc(var(--header-height) + var(--space-7)) 0 var(--space-9);
  overflow: hidden;
  background:
    radial-gradient(circle at 85% 15%, var(--hero-glow), transparent 45%),
    radial-gradient(circle at 10% 90%, var(--hero-glow), transparent 40%),
    var(--color-bg);
}

.hero__eyebrow {
  margin-bottom: var(--space-4);
  color: var(--color-primary);
  font-size: var(--fs-sm);
  font-weight: var(--fw-bold);
  letter-spacing: 0.2em;
}

.hero__title {
  margin-bottom: var(--space-4);
  font-size: var(--fs-hero);
  font-weight: var(--fw-black);
  line-height: 1.25;
}

.hero__highlight {
  color: var(--color-primary);
}

.hero__typing-line {
  min-height: 1.6em;
  margin-bottom: var(--space-5);
  font-size: var(--fs-xl);
  font-weight: var(--fw-bold);
}

.hero__cursor {
  display: inline-block;
  margin-left: 2px;
  color: var(--color-primary);
  animation: blink 1s step-end infinite;
}

@keyframes blink {
  50% {
    opacity: 0;
  }
}

.hero__desc {
  max-width: 560px;
  margin-bottom: var(--space-6);
  color: var(--color-text-muted);
}

.hero__actions {
  display: flex;
  flex-wrap: wrap;
  gap: var(--space-3);
}

.hero__scroll {
  position: absolute;
  bottom: var(--space-5);
  left: 50%;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: var(--space-2);
  color: var(--color-text-muted);
  font-size: var(--fs-xs);
  letter-spacing: 0.2em;
  transform: translateX(-50%);
}

.hero__scroll::after {
  content: "";
  width: 1px;
  height: 40px;
  background: linear-gradient(var(--color-primary), transparent);
  animation: scroll-line 2s ease-in-out infinite;
}

@keyframes scroll-line {
  0%,
  100% {
    transform: scaleY(0.4);
    transform-origin: top;
  }
  50% {
    transform: scaleY(1);
    transform-origin: top;
  }
}
```

### 4-7. About

```css
/* [4-7] About ------------------------------------------------------ */
.about__content {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: var(--space-6);
}

.about__figure {
  flex-shrink: 0;
  width: 220px;
  text-align: center;
}

.about__image {
  width: 100%;
  aspect-ratio: 1 / 1;
  object-fit: cover;
  border: 4px solid var(--color-surface);
  border-radius: var(--radius-lg);
  box-shadow: var(--shadow-card);
}

.about__caption {
  margin-top: var(--space-3);
  color: var(--color-text-muted);
  font-size: var(--fs-sm);
}

.about__text p {
  margin-bottom: var(--space-4);
  color: var(--color-text-muted);
}

.about__text .about__lead {
  color: var(--color-text);
  font-size: var(--fs-lg);
  font-weight: var(--fw-bold);
}

.about__info {
  display: grid;
  grid-template-columns: 1fr;
  gap: var(--space-3);
  margin-top: var(--space-5);
}

.about__info-item {
  padding: var(--space-3) var(--space-4);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-md);
  background-color: var(--color-surface);
}

.about__info-item dt {
  color: var(--color-primary);
  font-size: var(--fs-xs);
  font-weight: var(--fw-bold);
  letter-spacing: 0.1em;
}

.about__info-item dd {
  font-weight: var(--fw-bold);
  word-break: break-all;
}
```

### 4-8. Skills

```css
/* [4-8] Skills ----------------------------------------------------- */
.skills__groups {
  display: grid;
  grid-template-columns: 1fr;
  gap: var(--space-5);
}

.skill-group {
  padding: var(--space-6) var(--space-5);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-lg);
  background-color: var(--color-surface);
  box-shadow: var(--shadow-card);
  transition: transform var(--transition), box-shadow var(--transition);
}

.skill-group:hover {
  transform: translateY(-6px);
  box-shadow: var(--shadow-card-hover);
}

.skill-group__title {
  display: flex;
  align-items: center;
  gap: var(--space-2);
  margin-bottom: var(--space-4);
  font-size: var(--fs-lg);
  font-weight: var(--fw-bold);
}

.skill-group__title::before {
  content: "";
  width: 4px;
  height: 1.1em;
  border-radius: 2px;
  background-color: var(--color-primary);
}

.skill-list {
  display: flex;
  flex-wrap: wrap;
  gap: var(--space-2);
}

.skill-item {
  display: flex;
  align-items: center;
  gap: var(--space-2);
  padding: var(--space-2) var(--space-3);
  border-radius: var(--radius-full);
  background-color: var(--color-bg-alt);
  font-size: var(--fs-sm);
  font-weight: var(--fw-medium);
}

.skill-item img {
  width: 24px;
  height: 24px;
}

/* 검은색 GitHub 아이콘은 다크 모드에서 흰색으로 반전 */
[data-theme="dark"] .icon-invert-dark {
  filter: invert(1);
}
```

### 4-9. Projects (Grid)

```css
/* [4-9] Projects (Grid) -------------------------------------------- */
.projects__filters {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: var(--space-2);
  margin-bottom: var(--space-6);
}

.filter-btn {
  padding: var(--space-2) var(--space-4);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-full);
  background-color: var(--color-surface);
  font-size: var(--fs-sm);
  font-weight: var(--fw-medium);
  transition: color var(--transition), border-color var(--transition), background-color var(--transition);
}

.filter-btn:hover {
  border-color: var(--color-primary);
  color: var(--color-primary);
}

.filter-btn.active {
  border-color: var(--color-primary);
  background-color: var(--color-primary);
  color: var(--color-on-primary);
}

.filter-btn__count {
  margin-left: var(--space-1);
  opacity: 0.7;
}

/* 핵심: auto-fit + minmax → 화면 폭에 맞춰 열 개수가 자동으로 바뀐다.
   min(280px, 100%)는 아주 좁은 화면(320px)에서 카드가 넘치지 않게 막아 준다. */
.projects__grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(280px, 100%), 1fr));
  gap: var(--space-5);
}

.project-card {
  display: flex;
  flex-direction: column;
  padding: var(--space-5);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-lg);
  background-color: var(--color-surface);
  box-shadow: var(--shadow-card);
  animation: fade-up 0.5s ease both;
  transition: transform var(--transition), box-shadow var(--transition), border-color var(--transition);
}

.project-card:hover {
  border-color: var(--color-primary);
  box-shadow: var(--shadow-card-hover);
  transform: translateY(-8px);
}

@keyframes fade-up {
  from {
    opacity: 0;
    transform: translateY(20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.project-card__top {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: var(--space-3);
}

.project-card__lang {
  padding: var(--space-1) var(--space-3);
  border-radius: var(--radius-full);
  background-color: var(--color-primary-soft);
  color: var(--color-primary);
  font-size: var(--fs-xs);
  font-weight: var(--fw-bold);
}

.project-card__stars {
  color: var(--color-text-muted);
  font-size: var(--fs-sm);
}

.project-card__title {
  margin-bottom: var(--space-2);
  font-size: var(--fs-lg);
  font-weight: var(--fw-bold);
  word-break: break-all;
}

.project-card__desc {
  flex-grow: 1;
  margin-bottom: var(--space-4);
  color: var(--color-text-muted);
  font-size: var(--fs-sm);
}

.project-card__meta {
  margin-bottom: var(--space-4);
  color: var(--color-text-muted);
  font-size: var(--fs-xs);
}

.project-card__links {
  display: flex;
  flex-wrap: wrap;
  gap: var(--space-4);
}

.project-card__link {
  color: var(--color-primary);
  font-size: var(--fs-sm);
  font-weight: var(--fw-bold);
}

.project-card__link:hover {
  text-decoration: underline;
}

/* 로딩 / 에러 / 빈 상태 */
.projects__status {
  padding: var(--space-7) var(--space-4);
  color: var(--color-text-muted);
  text-align: center;
}

.spinner {
  width: 44px;
  height: 44px;
  margin: 0 auto var(--space-4);
  border: 4px solid var(--color-border);
  border-top-color: var(--color-primary);
  border-radius: 50%;
  animation: spin 0.8s linear infinite;
}

@keyframes spin {
  to {
    transform: rotate(360deg);
  }
}

.status__icon {
  margin-bottom: var(--space-3);
  font-size: 2.5rem;
}

.status__message {
  margin-bottom: var(--space-2);
  color: var(--color-text);
  font-size: var(--fs-lg);
  font-weight: var(--fw-bold);
}

.status__detail {
  margin-bottom: var(--space-5);
  font-size: var(--fs-sm);
}
```

### 4-10. Contact & Form

```css
/* [4-10] Contact & Form -------------------------------------------- */
.contact__content {
  display: grid;
  grid-template-columns: 1fr;
  gap: var(--space-6);
}

.contact__info-title {
  margin-bottom: var(--space-3);
  font-size: var(--fs-xl);
  font-weight: var(--fw-black);
}

.contact__info-desc {
  margin-bottom: var(--space-5);
  color: var(--color-text-muted);
}

.contact__list {
  display: flex;
  flex-direction: column;
  gap: var(--space-3);
}

.contact__item {
  display: flex;
  align-items: center;
  gap: var(--space-4);
  padding: var(--space-4);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-md);
  background-color: var(--color-surface);
}

.contact__item-label {
  color: var(--color-text-muted);
  font-size: var(--fs-xs);
}

.contact__item-value {
  font-weight: var(--fw-bold);
  word-break: break-all;
  transition: color var(--transition);
}

.contact__item-value:hover {
  color: var(--color-primary);
}

.contact-form {
  padding: var(--space-6) var(--space-5);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-lg);
  background-color: var(--color-surface);
  box-shadow: var(--shadow-card);
}

.form-group {
  margin-bottom: var(--space-4);
}

.form-label {
  display: block;
  margin-bottom: var(--space-2);
  font-size: var(--fs-sm);
  font-weight: var(--fw-bold);
}

.form-required {
  color: var(--color-error);
}

.form-input {
  width: 100%;
  padding: var(--space-3) var(--space-4);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-md);
  background-color: var(--color-bg);
  transition: border-color var(--transition), box-shadow var(--transition);
}

.form-input::placeholder {
  color: var(--color-text-muted);
  opacity: 0.7;
}

.form-input:focus {
  outline: none;
  border-color: var(--color-primary);
  box-shadow: 0 0 0 3px var(--color-primary-soft);
}

.form-textarea {
  min-height: 140px;
  resize: vertical;
}

/* JS가 유효성 상태에 따라 붙이는 클래스 */
.form-input.invalid {
  border-color: var(--color-error);
}

.form-input.invalid:focus {
  box-shadow: 0 0 0 3px rgba(229, 72, 77, 0.2);
}

.form-input.valid {
  border-color: var(--color-success);
}

/* 에러 메시지: 입력 필드 바로 아래. 빈 줄 높이를 미리 잡아 레이아웃 흔들림 방지 */
.form-error {
  min-height: 1.25rem;
  margin-top: var(--space-1);
  color: var(--color-error);
  font-size: var(--fs-xs);
  font-weight: var(--fw-medium);
}

.form-result {
  margin-top: var(--space-4);
  padding: var(--space-3) var(--space-4);
  border-radius: var(--radius-md);
  font-weight: var(--fw-bold);
  text-align: center;
}

.form-result--success {
  background-color: rgba(18, 161, 80, 0.12);
  color: var(--color-success);
}

.form-result--error {
  background-color: rgba(229, 72, 77, 0.12);
  color: var(--color-error);
}
```

### 4-11. Footer

```css
/* [4-11] Footer ---------------------------------------------------- */
/* 코디세이처럼 푸터는 라이트/다크 모두 어두운 배경 */
.footer {
  padding: var(--space-7) 0;
  border-top: 1px solid var(--color-border);
  background-color: var(--color-footer-bg);
  color: var(--color-footer-text);
  font-size: var(--fs-sm);
}

.footer__inner {
  display: flex;
  flex-direction: column;
  gap: var(--space-6);
}

.footer__logo {
  display: inline-flex;
  align-items: center;
  gap: var(--space-2);
  margin-bottom: var(--space-4);
  color: #ffffff;
  font-size: var(--fs-lg);
  font-weight: var(--fw-black);
}

.footer__address {
  font-style: normal;
}

.footer__addr-list li {
  display: flex;
  gap: var(--space-3);
  margin-bottom: var(--space-1);
}

.footer__label {
  min-width: 56px;
  color: #ffffff;
  font-weight: var(--fw-bold);
}

.footer__addr-list a:hover {
  color: #ffffff;
  text-decoration: underline;
}

.footer__copyright {
  margin-top: var(--space-4);
  font-size: var(--fs-xs);
}

.footer__social {
  display: flex;
  gap: var(--space-3);
}

.footer__social-link {
  display: grid;
  place-items: center;
  width: 44px;
  height: 44px;
  border: 1px solid rgba(255, 255, 255, 0.15);
  border-radius: var(--radius-full);
  background-color: rgba(255, 255, 255, 0.06);
  transition: background-color var(--transition), border-color var(--transition), transform var(--transition);
}

.footer__social-link:hover {
  border-color: var(--color-primary);
  background-color: var(--color-primary);
  transform: translateY(-3px);
}

/* 검은 GitHub 아이콘 → 어두운 푸터에서는 흰색으로 */
.footer__social-icon--github {
  filter: invert(1);
}

/* hover 시 모든 아이콘을 흰색으로 */
.footer__social-link:hover img {
  filter: brightness(0) invert(1);
}
```

### 4-12. 스크롤 탑 버튼

```css
/* [4-12] 스크롤 탑 버튼 ---------------------------------------------- */
.scroll-top {
  position: fixed;
  right: var(--space-5);
  bottom: var(--space-5);
  z-index: 90;
  width: 48px;
  height: 48px;
  border-radius: var(--radius-full);
  background-color: var(--color-primary);
  color: var(--color-on-primary);
  font-size: var(--fs-xl);
  font-weight: var(--fw-bold);
  box-shadow: 0 8px 20px rgba(4, 112, 252, 0.35);
  opacity: 0;
  visibility: hidden;
  transform: translateY(20px);
  transition: opacity var(--transition), visibility var(--transition),
    transform var(--transition), background-color var(--transition);
}

/* JS: 스크롤 300px 이상이면 .show가 붙는다 */
.scroll-top.show {
  opacity: 1;
  visibility: visible;
  transform: translateY(0);
}

.scroll-top.show:hover {
  background-color: var(--color-primary-hover);
  transform: translateY(-4px);
}
```

### 4-13. 스크롤 애니메이션

```css
/* [4-13] 스크롤 애니메이션 ------------------------------------------- */
/* 처음엔 투명 + 아래에 있다가, Intersection Observer가 .visible을 붙이면 제자리로 */
.reveal {
  opacity: 0;
  transform: translateY(40px);
  transition: opacity 0.8s ease, transform 0.8s ease;
}

.reveal.visible {
  opacity: 1;
  transform: translateY(0);
}

/* 움직임 줄이기 설정을 켠 사용자에게는 애니메이션 없이 바로 보여 준다 */
@media (prefers-reduced-motion: reduce) {
  html {
    scroll-behavior: auto;
  }

  .reveal {
    opacity: 1;
    transform: none;
    transition: none;
  }

  *,
  *::before,
  *::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
  }
}
```

> ⚠️ 이 블록을 붙인 직후에는 `.reveal`이 붙은 요소(섹션 제목, 카드 등)가 **투명해져서 안 보입니다.** JS(Step 7)가 `.visible`을 붙여 줘야 나타나므로 정상입니다.

### 4-14. 태블릿 (768px 이상)

```css
/* [4-14] 태블릿 (768px 이상) ----------------------------------------- */
/* 모바일 퍼스트: 위의 코드는 모두 "모바일" 기준.
   화면이 커질 때만 덮어쓸 부분을 min-width 미디어 쿼리에 적는다. */
@media (min-width: 768px) {
  :root {
    --fs-hero: 3.25rem;
    --fs-2xl: 2.5rem;
  }

  .container,
  .nav {
    padding: 0 var(--space-6);
  }

  .section {
    padding: var(--space-9) 0;
  }

  /* 햄버거 숨기고, 메뉴를 가로로 펼친다 */
  .hamburger {
    display: none;
  }

  .nav__menu {
    position: static;
    flex-direction: row;
    gap: var(--space-1);
    width: auto;
    padding: 0;
    border: 0;
    background-color: transparent;
    box-shadow: none;
    opacity: 1;
    visibility: visible;
    transform: none;
  }

  .nav__link {
    padding: var(--space-2) var(--space-3);
    border-radius: var(--radius-full);
  }

  .about__content {
    flex-direction: row;
    align-items: flex-start;
    gap: var(--space-8);
  }

  .about__figure {
    width: 280px;
  }

  .about__info {
    grid-template-columns: repeat(2, 1fr);
  }

  .skills__groups {
    grid-template-columns: repeat(2, 1fr);
  }

  .contact-form {
    padding: var(--space-7) var(--space-6);
  }

  .footer__inner {
    flex-direction: row;
    justify-content: space-between;
    align-items: flex-end;
  }
}
```

### 4-15. 데스크톱 (1024px 이상)

```css
/* [4-15] 데스크톱 (1024px 이상) -------------------------------------- */
@media (min-width: 1024px) {
  :root {
    --fs-hero: 4.25rem;
    --fs-2xl: 2.75rem;
    --header-height: 72px;
  }

  .nav__menu {
    gap: var(--space-2);
  }

  .nav__link {
    padding: var(--space-2) var(--space-4);
  }

  .about__figure {
    width: 340px;
  }

  .skills__groups {
    grid-template-columns: repeat(3, 1fr);
  }

  .contact__content {
    grid-template-columns: 1fr 1.4fr;
    gap: var(--space-8);
  }
}
```

✅ **확인** (F12 → 디바이스 툴바 `Ctrl + Shift + M`으로 폭을 바꿔 가며)
- [ ] **390px(모바일)**: 메뉴 글자는 안 보이고, 오른쪽 위에 🌙 버튼과 햄버거(≡)가 보인다.
- [ ] **800px(태블릿)**: 햄버거가 사라지고 About / Skills / Projects / Contact 메뉴가 가로로 보인다. About이 사진–글 가로 배치가 된다.
- [ ] **1280px(데스크톱)**: Hero 제목이 매우 커지고, Skills 카드가 3열이 된다.
- [ ] 버튼에 마우스를 올리면 살짝 위로 뜨고 색이 부드럽게 바뀐다.
- [ ] 섹션 제목·카드가 안 보이는 것은 정상 (Step 7 이후 해결).

---

## Step 5. 다크 모드 (`js/theme.js`)

```js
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
```

> 💡 **흐름 #1**: `click` → `setTheme()` → `themeState.theme` 변경 + `localStorage` 저장 → `renderTheme()`이 `<html data-theme="dark">` 설정 → CSS [4-2] 변수가 적용되어 전체 색이 바뀜.
> 초기값은 **저장된 값 → 시스템 설정 → light** 순서입니다. 사용자가 직접 버튼을 누른 경우에만 저장하므로, 한 번도 누르지 않은 사용자는 OS 다크 모드를 계속 따라갑니다. (보너스: `prefers-color-scheme`)

✅ 확인은 Step 11 이후에 한꺼번에 합니다. (`main.js`가 `initTheme()`을 호출해야 동작)

---

## Step 6. 햄버거 메뉴 & 부드러운 스크롤 (`js/navigation.js`)

```js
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
```

> 💡 **흐름 #5**: `click` → `setMenuOpen(!isMenuOpen)` → `renderMenu()`가 `classList.toggle('active', isMenuOpen)`. 두 번째 인자를 주면 "토글"이 아니라 **상태와 정확히 일치**시키므로, 상태와 화면이 어긋날 일이 없습니다.
> 앵커 링크는 `event.preventDefault()`로 기본 "순간 이동"을 막고 `scrollIntoView({ behavior: 'smooth' })`로 이동합니다. 고정 헤더에 제목이 가려지지 않는 것은 CSS의 `scroll-margin-top` 덕분입니다.

---

## Step 7. 스크롤 효과 (`js/scroll.js`)

```js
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
```

> 💡 **흐름 #6**: `scroll` → 현재 `scrollY`로 다음 상태 계산 → **값이 바뀌었을 때만** `renderScrollUI()`. scroll 이벤트는 1초에 수십 번 발생하므로, 상태 비교로 불필요한 DOM 조작을 줄였습니다.
> Intersection Observer는 scroll 이벤트 없이도 "요소가 화면에 들어왔는지"를 브라우저가 알려 줍니다. 한 번 나타난 요소는 `unobserve`로 관찰을 끊습니다.

---

## Step 8. 타이핑 효과 (`js/typing.js`)

```js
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
```

> 💡 타이머(`setTimeout`)도 "이벤트"로 볼 수 있습니다. 타이머 → 상태(`charIndex` 등) 한 단계 변경 → `renderTyping()`이 `textContent` 갱신 → 다음 타이머 예약. 스크린 리더에는 HTML의 `sr-only` 문장만 읽히도록 타이핑 글자는 `aria-hidden="true"`로 숨겼습니다.

---

## Step 9. GitHub API 연동 (`js/projects.js`)

```js
/**
 * projects.js — GitHub API 연동 + 언어별 필터
 *
 * 흐름 1: [페이지 로드 / 재시도 click] → [status: loading → success | empty | error] → [renderProjects()]
 * 흐름 2: [필터 버튼 click] → [filter 변경] → [renderProjects()로 카드 목록 변경]
 */

const GITHUB_API_URL = 'https://api.github.com/users/김동은/repos';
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
```

> 💡 **흐름 #2, #4**
> - `fetchProjects()` → `status: 'loading'` → 응답에 따라 `'success'` / `'empty'` / `'error'` → `renderProjects()`가 `status`만 보고 화면을 결정
> - 필터 버튼 `click` → `setProjectState({ filter })` → `renderProjects()`가 `getFilteredRepos()`(= `array.filter()`) 결과로 카드를 다시 그림
>
> **보안**: 저장소 설명은 외부 데이터이므로 `innerHTML`에 넣기 전 `escapeHTML()`로 `<`, `>` 등을 변환합니다. (설명에 `<script>`가 들어 있어도 글자로만 표시됨)
> **포크 제외**: `data.filter(({ fork }) => !fork)` — 내가 직접 만든 저장소만 보여 줍니다. 포크도 보이게 하려면 이 줄을 `const repos = data;`로 바꾸세요.
> **API 주의**: 인증 없이 **시간당 60회** 제한이 있습니다. 개발 중 새로고침을 너무 자주 하면 403 에러 화면이 뜨는데, 이것 자체가 "에러 상태 UI" 확인 방법이기도 합니다. 1시간 뒤 자동 해제됩니다.

---

## Step 10. 문의 폼 (`js/form.js`)

```js
/**
 * form.js — 문의 폼 유효성 검사 + 전송
 *
 * 흐름: [input / focusout / submit 이벤트] → [formState(values, errors, touched, status) 변경]
 *       → [renderForm()으로 에러 메시지 표시·숨김, 성공 메시지 표시]
 */

// ✏️ (보너스) Formspree 주소를 넣으면 실제 이메일이 전송됩니다. 비워 두면 "데모 모드"로 동작합니다.
//    예) 'https://formspree.io/f/abcdwxyz'
const FORMSPREE_ENDPOINT = '';

const FORM_FIELDS = ['name', 'email', 'message'];
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const MESSAGE_MIN_LENGTH = 10;

// 필드별 검사 함수: 통과하면 '', 실패하면 에러 문구를 돌려준다
const formValidators = {
  name: (value) => (value.trim() ? '' : '이름을 입력해 주세요.'),
  email: (value) => {
    if (!value.trim()) return '이메일을 입력해 주세요.';
    if (!EMAIL_PATTERN.test(value.trim())) return '올바른 이메일 형식이 아닙니다. (예: name@example.com)';
    return '';
  },
  message: (value) => {
    if (!value.trim()) return '메시지를 입력해 주세요.';
    if (value.trim().length < MESSAGE_MIN_LENGTH) return `메시지는 ${MESSAGE_MIN_LENGTH}자 이상 입력해 주세요.`;
    return '';
  },
};

// { name: 초기값, email: 초기값, message: 초기값 } 객체를 만들어 주는 도우미
const createFieldMap = (initialValue) =>
  Object.fromEntries(FORM_FIELDS.map((field) => [field, initialValue]));

const createInitialFormState = () => ({
  values: createFieldMap(''),
  errors: createFieldMap(''),
  touched: createFieldMap(false), // 사용자가 한 번이라도 건드렸는지
  status: 'idle', // 'idle' | 'submitting' | 'success' | 'error'
});

// 상태(State)
let formState = createInitialFormState();

const setFormState = (partialState) => {
  formState = { ...formState, ...partialState };
  renderForm();
};

// 값 객체 전체를 검사 → { name: '...', email: '', message: '...' }
const validateAll = (values) =>
  Object.fromEntries(
    Object.entries(values).map(([field, value]) => [field, formValidators[field](value)])
  );

/* ---------- 렌더링 ---------- */

const renderForm = () => {
  const { errors, touched, status } = formState;
  const submitButton = document.querySelector('#submit-btn');
  const resultBox = document.querySelector('#form-result');

  // 1) 필드별 에러 메시지 & 테두리 색
  FORM_FIELDS.forEach((field) => {
    const input = document.querySelector(`#${field}`);
    const errorText = document.querySelector(`#${field}-error`);
    const visibleError = touched[field] ? errors[field] : '';

    errorText.textContent = visibleError;
    input.classList.toggle('invalid', Boolean(visibleError));
    input.classList.toggle('valid', touched[field] && !errors[field]);
    input.setAttribute('aria-invalid', String(Boolean(visibleError)));
  });

  // 2) 제출 버튼
  submitButton.disabled = status === 'submitting';
  submitButton.textContent = status === 'submitting' ? '전송 중...' : '메시지 보내기';

  // 3) 결과 메시지 (classList.add / remove 사용)
  resultBox.classList.remove('form-result--success', 'form-result--error');

  if (status === 'success') {
    resultBox.textContent = '메시지가 성공적으로 전송되었습니다! 빠르게 답변드릴게요 😊';
    resultBox.classList.add('form-result--success');
    resultBox.classList.remove('is-hidden');
  } else if (status === 'error') {
    resultBox.textContent = '전송에 실패했습니다. 잠시 후 다시 시도해 주세요.';
    resultBox.classList.add('form-result--error');
    resultBox.classList.remove('is-hidden');
  } else {
    resultBox.textContent = '';
    resultBox.classList.add('is-hidden');
  }
};

/* ---------- 전송 ---------- */

const sendMessage = async (values) => {
  // 데모 모드: 실제 전송 없이 0.8초 기다린 뒤 성공 처리
  if (!FORMSPREE_ENDPOINT) {
    await new Promise((resolve) => setTimeout(resolve, 800));
    return;
  }

  const response = await fetch(FORMSPREE_ENDPOINT, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
    body: JSON.stringify(values),
  });

  if (!response.ok) {
    throw new Error(`전송 실패 (HTTP ${response.status})`);
  }
};

/* ---------- 이벤트 핸들러 ---------- */

// input: 글자를 입력할 때마다 값과 에러를 갱신 (실시간 검증)
const handleFormInput = (event) => {
  const { name, value } = event.target;
  if (!FORM_FIELDS.includes(name)) return;

  setFormState({
    values: { ...formState.values, [name]: value },
    errors: { ...formState.errors, [name]: formValidators[name](value) },
    status: formState.status === 'submitting' ? 'submitting' : 'idle', // 새로 입력하면 이전 결과 메시지 숨김
  });
};

// focusout: 칸을 벗어나면 "건드림" 처리 → 이때부터 에러가 보인다
const handleFormBlur = (event) => {
  const { name } = event.target;
  if (!FORM_FIELDS.includes(name) || formState.touched[name]) return;

  setFormState({ touched: { ...formState.touched, [name]: true } });
};

// submit: 기본 동작(새로고침) 막기 → 전체 검사 → 통과 시 전송
const handleFormSubmit = async (event) => {
  event.preventDefault();
  const form = event.currentTarget;

  const errors = validateAll(formState.values);
  const hasError = Object.values(errors).some(Boolean);

  setFormState({ errors, touched: createFieldMap(true), status: 'idle' });

  if (hasError) {
    // 첫 번째로 틀린 칸에 커서를 옮겨 준다
    const firstInvalidField = FORM_FIELDS.find((field) => errors[field]);
    document.querySelector(`#${firstInvalidField}`).focus();
    return;
  }

  setFormState({ status: 'submitting' });

  try {
    await sendMessage(formState.values);
    form.reset();
    setFormState({ ...createInitialFormState(), status: 'success' });
  } catch (error) {
    console.error(error);
    setFormState({ status: 'error' });
  }
};

const initContactForm = () => {
  const form = document.querySelector('#contact-form');

  // 이벤트 위임: 폼 하나에 연결해서 세 개의 입력칸 이벤트를 모두 처리
  form.addEventListener('input', handleFormInput);
  form.addEventListener('focusout', handleFormBlur);
  form.addEventListener('submit', handleFormSubmit);

  renderForm();
};
```

> 💡 **흐름 #3**
> - `input` → 값·에러 상태 갱신 → (한 번 건드린 칸이면) 에러 메시지 즉시 표시/숨김
> - `focusout` → `touched: true` → 이때부터 에러가 보임 (처음 타이핑하자마자 빨간 글씨가 뜨는 불편함 방지)
> - `submit` → `event.preventDefault()` → 전체 검사 → 실패 시 첫 번째 오류 칸에 포커스 / 성공 시 "전송 중..." → 성공 메시지 + 폼 초기화
>
> `touched` 상태가 없으면 페이지를 열자마자 세 칸 모두 빨간 에러가 뜨게 됩니다. "언제 에러를 보여 줄지"도 상태로 관리한다는 점이 핵심입니다.

### 10-1. (보너스) Formspree로 실제 이메일 받기

> 하지 않아도 폼은 "데모 모드"로 성공 메시지까지 정상 동작합니다.

1. [formspree.io](https://formspree.io) 가입 (✏️ 본인 이메일)
2. **+ New Form** → 이름 `portfolio` → 생성
3. 화면에 나온 Endpoint(`https://formspree.io/f/xxxxxxxx`) 복사
4. `js/form.js` 상단을 수정:
   ```js
   const FORMSPREE_ENDPOINT = 'https://formspree.io/f/xxxxxxxx'; // ✏️ [직접 입력] 본인 주소
   ```
5. 배포 후 사이트에서 폼을 제출 → 처음 1회는 Formspree가 보낸 **확인 메일**의 링크를 눌러 활성화 → 이후 제출부터 메일 도착

📸 **[스크린샷]** (보너스 했을 경우) 받은 메일함 화면을 `images/screenshots/formspree-mail.png`로 저장하고 아래 줄을 README [2-4]에 추가:
```md
![Formspree 수신 메일](images/screenshots/formspree-mail.png)
```

---

## Step 11. 앱 시작점 (`js/main.js`)

```js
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
```

> 💡 `defer` 스크립트는 HTML 파싱이 끝난 뒤 **`<head>`에 적힌 순서대로** 실행됩니다. 그래서 `main.js`가 실행될 때는 ① DOM이 전부 준비되어 있고 ② 앞 파일들의 함수(`initTheme` 등)가 모두 정의되어 있습니다. `DOMContentLoaded`를 따로 기다릴 필요가 없는 이유입니다.
> ⚠️ 각 파일의 최상위 변수·함수 이름은 **서로 겹치면 안 됩니다.** (`const`를 같은 이름으로 두 번 선언하면 SyntaxError) 그래서 `themeState`, `navState`, `projectState`처럼 기능 이름을 붙였습니다.

✅ **확인**: Live Server 페이지를 새로고침하고 F12 → Console에 **빨간 에러가 하나도 없다.**

---

## Step 12. 전체 기능 테스트

Live Server(`http://127.0.0.1:5500`)에서 아래를 모두 확인하세요.

### 레이아웃 & 반응형 (F12 → `Ctrl + Shift + M`)
- [ ] 320px / 390px / 768px / 1024px / 1440px 어디서도 **가로 스크롤바가 생기지 않는다.**
- [ ] 모바일: 메뉴 숨김 + 햄버거 표시 / 768px 이상: 메뉴 가로 표시 + 햄버거 숨김
- [ ] Projects 카드가 화면 폭에 따라 1열 → 2열 → 3열로 바뀐다.

### 인터랙션
- [ ] (모바일) 햄버거 클릭 → 메뉴 펼침 + 아이콘이 ✕로 변함 → 다시 클릭 → 닫힘
- [ ] (모바일) 메뉴 링크 클릭 → 해당 섹션으로 부드럽게 이동 + 메뉴 자동 닫힘
- [ ] 메뉴 / "프로젝트 보기" / "연락하기" 클릭 → 부드럽게 이동, 섹션 제목이 헤더에 가려지지 않음
- [ ] 60px 이상 내리면 헤더에 배경색 + 아래 경계선이 생김, 맨 위로 가면 다시 투명
- [ ] 300px 이상 내리면 오른쪽 아래 ↑ 버튼 등장 → 클릭 시 맨 위로 부드럽게 이동
- [ ] 스크롤하면 섹션 제목·카드가 아래에서 위로 떠오르며 나타남
- [ ] Hero의 문구가 한 글자씩 써지고 지워지며 3개 문구가 반복됨

### 다크 모드
- [ ] 🌙 클릭 → 검은 배경 + ☀️ 아이콘 / 다시 클릭 → 원래대로
- [ ] 다크 모드 상태에서 **새로고침(F5)** → 다크 모드 유지
- [ ] F12 → Application → Local Storage → `portfolio-theme` 값이 `dark`/`light`로 바뀌는 것 확인
- [ ] (보너스) Local Storage 값을 삭제하고, OS 설정을 다크 모드로 바꾼 뒤 새로고침 → 자동으로 다크 모드

### GitHub API (Projects)
- [ ] 새로고침 직후 스피너 + "로딩 중..."이 잠깐 보였다가 카드가 나타남
  - 로딩이 너무 빨라 안 보이면: F12 → Network → `No throttling`을 **`Slow 3G`**로 바꾸고 새로고침
- [ ] 카드에 언어 / ★ 개수 / 저장소 이름 / 설명 / 업데이트 날짜 / "GitHub 보기 →" 링크
- [ ] 필터 버튼(전체, JavaScript, ...) 클릭 → 해당 언어 카드만 표시, 버튼이 파랗게 활성화
- [ ] **에러 상태**: F12 → Network → `No throttling`을 **`Offline`**으로 → 새로고침 → "프로젝트를 불러올 수 없습니다" + 다시 시도 버튼 → Online으로 바꾸고 "다시 시도" 클릭 → 카드 표시
- [ ] **빈 상태**: `js/projects.js`의 `GITHUB_API_URL`을 잠시 `'https://api.github.com/users/brzslv/repos'`(저장소 없는 계정) 등으로 바꾸면 "표시할 프로젝트가 없습니다" → 확인 후 **반드시 원래 주소로 되돌리기**

### 폼
- [ ] 아무것도 입력하지 않고 "메시지 보내기" → 세 칸 아래에 빨간 에러 메시지 + 첫 칸(이름)에 커서 이동, **페이지 새로고침 없음**
- [ ] 이메일에 `abc` 입력 → "올바른 이메일 형식이 아닙니다" / `abc@test.com` → 에러 사라지고 초록 테두리
- [ ] 메시지 9자 이하 → "10자 이상" 에러
- [ ] 모두 올바르게 입력 후 제출 → 버튼 "전송 중..." → 초록색 성공 메시지 + 입력칸 비워짐
- [ ] 라벨(예: "이메일")을 클릭하면 해당 입력칸에 커서가 들어감 (for–id 연결 확인)

### 코드 규칙 (VS Code `Ctrl + Shift + F` 전체 검색)
- [ ] `var ` 검색 → JS 파일에 결과 0개 (CSS의 `var(`는 무관)
- [ ] `onclick` 검색 → 0개
- [ ] `style="` 검색 → 0개

---

## Step 13. GitHub(brzslv) 업로드 & GitHub Pages 배포

> ⚠️ 진행중인 학교 과제로 인해 **본 계정(dukimi) 연결 불가**. **부계정(brzslv)**로 진행.

### 13-1. brzslv로 로그인

1. Chrome에서 github.com의 본 계정을 **로그아웃**하거나, **시크릿 창**(`Ctrl + Shift + N`)을 엽니다.
2. `brzslv`로 로그인 → 오른쪽 위 프로필을 눌러 `brzslv`인지 확인

📸 **[스크린샷]** 프로필 메뉴에 `brzslv`가 보이는 화면 → `images/screenshots/deploy-1-login.png`

### 13-2. 저장소 만들기

1. 오른쪽 위 **+** → **New repository**
2. 설정:
   - Owner: **brzslv**
   - Repository name: **`brzslv.github.io`**
   - **Public** (무료 계정은 Public이어야 Pages 사용 가능)
   - "Add a README file" **체크하지 않기** (로컬 README와 충돌 방지)
3. **Create repository**

📸 **[스크린샷]** Owner가 `brzslv`로 보이는 생성 화면(또는 생성 직후 빈 저장소 화면) → `images/screenshots/deploy-2-repo.png`

### 13-3. 로컬 Git 설정 (이 폴더에서만 brzslv 사용)

VS Code 터미널에서 `portfolio` 폴더 위치인지 확인 후:

```bash
git init
git config user.name "brzslv"
git config user.email "dongen5631@naver.com"
git config user.name   # → brzslv 가 출력되는지 확인
```

> 💡 `--global` 없이 설정하면 **이 폴더에서만** brzslv로 커밋되고, 다른 프로젝트의 본 계정 설정은 그대로입니다.

### 13-4. 원격 저장소 연결 & 업로드

```bash
git add .
git commit -m "feat: 반응형 포트폴리오 웹사이트 완성"
git branch -M main
git remote add origin https://brzslv@github.com/brzslv/portfolio.git
git push -u origin main
```

- 주소에 `brzslv@`를 넣은 이유: PC에 본 계정 로그인 정보가 저장되어 있어도, Git이 **brzslv 계정으로 로그인하라고** 따로 묻게 만들기 위해서입니다.
- 브라우저 창이 뜨면 **brzslv로 로그인/승인**합니다. 비밀번호를 묻는다면 GitHub 비밀번호가 아니라 **Personal Access Token**을 입력해야 합니다:
  brzslv로 로그인한 상태에서 Settings → Developer settings → Personal access tokens → Tokens (classic) → Generate new token → `repo` 체크 → 생성된 토큰 복사 → 비밀번호 칸에 붙여넣기

```bash
git log -1 --format="%an <%ae>"   # → brzslv <...> 가 출력되면 성공
git remote -v                      # → brzslv/portfolio.git 확인
```

📸 **[스크린샷]** `git push` 성공 메시지 + `git log`/`git remote -v` 결과가 보이는 터미널 → `images/screenshots/deploy-3-push.png`

### 13-5. GitHub Pages 켜기

1. github.com/brzslv/portfolio → **Settings** → 왼쪽 **Pages**
2. **Build and deployment**
   - Source: **Deploy from a branch**
   - Branch: **`main`** / **`/ (root)`** → **Save**
3. 1~3분 기다린 뒤 새로고침 → 상단에 **"Your site is live at `https://brzslv.github.io/portfolio/`"** 표시
4. (선택) 저장소 메인 화면 오른쪽 **About** ⚙️ → Website에 배포 URL 입력 → 저장소 첫 화면에서 바로 링크가 보임

📸 **[스크린샷]** "Your site is live at ..." 문구가 보이는 Pages 설정 화면 → `images/screenshots/deploy-4-pages.png`

### 13-6. 배포 사이트 점검

배포 URL을 열고 **[Step 12](#step-12-전체-기능-테스트)의 체크리스트를 다시 한 번** 모두 확인합니다. (특히 이미지 깨짐, API 연동, 다크 모드 유지)

✏️ **[직접 입력]** README 맨 위 [1. 배포 URL & 저장소](#1-배포-url--저장소) 표의 두 주소를 실제 주소로 확인·수정합니다.

---

## Step 14. 스크린샷 촬영 & README 마무리

### 14-1. 캡처 방법 (Chrome 내장 기능, 추가 설치 없음)

1. **배포된 사이트**를 엽니다.
2. F12 → `Ctrl + Shift + M`(디바이스 툴바) → 상단에서 크기 선택
3. `Ctrl + Shift + P` → `screenshot` 입력 →
   - **Capture screenshot**: 지금 보이는 화면만
   - **Capture full size screenshot**: 페이지 전체 (⚠️ 등장 애니메이션 때문에 아래쪽이 비어 보이면, 먼저 페이지 끝까지 한 번 스크롤한 뒤 캡처)
4. 다운로드된 파일 이름을 아래 표대로 바꿔 `images/screenshots/`에 넣습니다.

### 14-2. 📸 캡처 목록

| 파일명 | 화면 크기 | 찍는 방법 |
|---|---|---|
| `desktop-light.png` | 1280 × 800 | 라이트 모드, 맨 위(Hero) |
| `desktop-dark.png` | 1280 × 800 | 다크 모드, 맨 위(Hero) |
| `mobile-light.png` | iPhone 12 Pro (390) | 라이트 모드, Hero |
| `mobile-dark.png` | iPhone 12 Pro (390) | 다크 모드, Projects 섹션 |
| `mobile-menu.png` | iPhone 12 Pro (390) | 햄버거 메뉴를 연 상태 |
| `state-loading.png` | 1280 | Network `Slow 3G` → 새로고침 직후 Projects 섹션 |
| `state-success.png` | 1280 | 필터 버튼 하나(예: JavaScript)를 누른 상태 |
| `state-error.png` | 1280 | Network `Offline` → 새로고침 → Projects 섹션 |
| `state-empty.png` | 1280 | Step 12의 빈 상태 테스트 방법 사용 (**로컬에서** 촬영 후 주소 원복) |
| `form-error.png` | 1280 | 빈 폼 제출 + 이메일 `abc` 입력 상태 |
| `form-success.png` | 1280 | 정상 제출 후 성공 메시지 |
| `deploy-1~4-*.png` | - | Step 13에서 캡처한 4장 |

### 14-3. 최종 커밋 & 푸시

```bash
git add .
git commit -m "docs: README 스크린샷 및 배포 URL 추가"
git push
```

1~2분 뒤 github.com/brzslv/portfolio 첫 화면의 README에 스크린샷이 모두 보이면 완료입니다.

### 14-4. 📤 제출물 체크

- [ ] GitHub 저장소 URL: ✏️ `https://github.com/brzslv/portfolio`
- [ ] 배포 사이트 URL: ✏️ `https://brzslv.github.io/portfolio/`
- [ ] 데스크톱 / 모바일 / 다크모드 스크린샷 (README 2번 섹션에 표시됨)
- [ ] brzslv 부계정 연결 과정 스크린샷 (README 2-5)
- [ ] README의 모든 ✏️ / 📸 표시를 채웠다. (`Ctrl + F`로 `✏️`, `📸` 검색해 남은 곳 확인 → 채운 곳의 표시는 지워도 됩니다)

---

## 문제 해결 (FAQ)

| 증상 | 원인 | 해결 |
|---|---|---|
| 섹션 제목·카드가 안 보이고 빈 공간만 있음 | JS 에러로 `.visible`이 안 붙음 | F12 Console의 빨간 에러부터 해결. 대부분 오타나 파일 누락 |
| Console: `Identifier 'xxx' has already been declared` | 두 JS 파일에 같은 이름의 `const`/`let` | 이 문서 코드를 그대로 썼는지 확인 (각 파일 이름이 겹치지 않게 설계됨) |
| Console: `initTheme is not defined` | `theme.js`가 비었거나, `<script>` 순서가 다름 | Step 3 `<head>`의 script 순서 확인 (`main.js`가 **마지막**) |
| CSS가 전혀 적용 안 됨 | 경로 오타 | `<link href="css/style.css">` — 앞에 `/`를 붙이면 GitHub Pages에서 깨짐 (**상대 경로** 유지) |
| 로컬에선 이미지가 보이는데 배포 후 깨짐 | 파일명 대소문자 불일치 | GitHub Pages는 `Profile.jpg` ≠ `profile.jpg`. 파일명을 소문자로 통일 |
| 계속 "요청 한도(시간당 60회)를 초과" 에러 | 레이트 리밋 | 1시간 기다리면 자동 해제. 같은 Wi-Fi를 쓰는 사람과 한도를 공유하므로 학교에서 더 빨리 걸릴 수 있음. 휴대폰 핫스팟으로 테스트 가능 |
| 카드가 하나도 없이 "표시할 프로젝트가 없습니다" | `김동은` 계정의 저장소가 전부 포크이거나 비공개 | 공개 저장소를 만들거나, Step 9 설명대로 포크 제외 줄을 수정 |
| `git push` 시 `Permission to brzslv/portfolio.git denied to 김동은` | PC에 저장된 **본 계정** 로그인 정보로 push 시도 | `git remote set-url origin https://brzslv@github.com/brzslv/portfolio.git` 후 다시 push. 그래도 안 되면 Windows: 제어판 → 자격 증명 관리자 → Windows 자격 증명 → `git:https://github.com` 삭제 / macOS: 키체인 접근 → `github.com` 삭제 |
| push 시 비밀번호가 틀렸다고 함 | GitHub는 비밀번호 대신 토큰 사용 | Step 13-4의 Personal Access Token 발급 방법 참고 |
| Pages 주소가 404 | 배포 대기 중 / 설정 누락 / `index.html` 위치 | 3분 기다리기, Settings → Pages 설정 재확인, `index.html`이 저장소 **최상위**에 있는지 확인 (portfolio 폴더째로 올리면 안 됨) |
| 다크 모드가 새로고침하면 풀림 | `localStorage` 저장 실패 | 시크릿 창은 창을 닫으면 저장값이 지워짐. 일반 창에서 확인 |
| 새로고침 순간 아주 잠깐 흰 화면이 깜빡임 (다크 모드) | `defer` 스크립트는 HTML 파싱 후 실행되므로 | 과제 규칙(`defer` 연결)을 지키기 위한 정상 동작 |
| 기술 스택 아이콘이 안 보임 | CDN(jsdelivr) 접속 차단된 네트워크 | 다른 네트워크에서 확인. 텍스트와 `alt`는 그대로 표시되므로 기능에는 문제 없음 |

---

<p align="center">© 김동은 · Built with HTML, CSS, Vanilla JavaScript</p>
