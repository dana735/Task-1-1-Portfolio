## HTML 기초 개념

### 자주 쓰는 태그

- 문단 만들기: `<p>`
- 이미지 넣기: `<img>`
- 링크 만들기: `<a>`
- 목록 만들기: `<ul>`, `<ol>`, `<li>`
- 콘텐츠 구조 만들기: `<header>`, `<main>`, `<section>`, `<footer>`

### README에 정리할 HTML 기초 개념

- HTML이란?
- HTML 기본 문서 구조
- HTML 태그와 요소의 차이
- 시맨틱 태그(Semantic Tags)
- 블록 요소와 인라인 요소
- HTML 속성(Attribute)

### 각 태그의 의미

| 태그 | 설명 |
|---|---|
| `<!DOCTYPE html>` | HTML5 문서 선언 |
| `<html>` | HTML 문서의 시작과 끝 |
| `<head>` | 문서의 정보 및 설정 |
| `<meta>` | 문자 인코딩 등 메타 정보 |
| `<title>` | 브라우저 탭 제목 |
| `<body>` | 실제 웹페이지에 표시되는 내용 |

핵심: HTML은 크게 `<head>`와 `<body>`로 나뉘어요.

- `<head>`: 웹페이지에 대한 정보
- `<body>`: 사용자에게 보여지는 콘텐츠

### Hero(히어로) 영역

웹 디자인에서 **Hero(히어로)**란 웹페이지에 접속했을 때 가장 먼저 눈에 띄는 대표 영역을 의미해요.
보통 페이지 상단에 위치하며, 서비스나 제품의 핵심 메시지를 전달하는 역할을 해요.

Hero 영역에 들어가는 요소

- Headline: 가장 큰 메인 제목
- Subheadline: 제목을 보충하는 설명
- CTA 버튼: 회원가입, 구매하기, 자세히 보기 등
- Hero Image: 대표 이미지 또는 일러스트
- Background: 배경색이나 배경 이미지

### Hero와 Semantic의 차이

| 용어 | 의미 |
|---|---|
| Hero | 웹페이지의 대표적인 상단 영역 |
| Semantic | HTML 요소가 가진 의미와 역할 |
| Header | 페이지 상단의 머리말 영역 |
| Main | 페이지의 주요 콘텐츠 영역 |

## CSS 기초 개념

### CSS의 주요 역할

- 색상 변경
- 글꼴 및 글자 크기 설정
- 배경 디자인
- 여백 및 간격 조절
- 요소의 위치와 정렬
- 화면 크기에 따른 반응형 디자인

### HTML과 CSS 비교

HTML (구조)

```html
<h1>안녕하세요! 웹 개발을 공부하고 있어요.</h1>
<button>시작하기</button>
```

CSS (디자인)

```css
h1 {
  color: #3b82f6;
}

button {
  background-color: #3b82f6;
  color: white;
  padding: 10px 20px;
  border-radius: 8px;
}
```

### CSS 용어 정리

- Selector (선택자)
- Property (속성)
- Value (속성값)
- Class (클래스)
- ID (아이디)
- Margin (바깥 여백)
- Padding (안쪽 여백)
- Border (테두리)
- Flexbox (플렉스 레이아웃)
- Grid (그리드 레이아웃)
- Responsive Design (반응형 디자인)
- Pseudo-class (가상 클래스)

### 한 줄 요약

- HTML = 구조
- CSS = 디자인
- JavaScript = 기능과 동작

이 세 가지가 웹 개발의 기본이에요!

## 레이아웃(Layout)

**레이아웃(Layout)**은 웹페이지에서 여러 요소를 어떤 위치와 형태로 배치할지 정하는 것을 의미해요.
쉽게 말하면 웹사이트의 전체적인 배치와 구성이에요.

일반적인 웹페이지 레이아웃은 다음과 같이 구성돼요.

- Header: 페이지 상단
- Navigation: 메뉴 영역
- Hero: 대표 콘텐츠 영역
- Main: 주요 콘텐츠
- Sidebar: 사이드 영역
- Footer: 페이지 하단

### CSS 레이아웃의 주요 종류

| 종류 | 설명 |
|---|---|
| Flexbox | 요소를 가로나 세로 방향으로 배치 (1차원 레이아웃) |
| Grid | 행과 열을 이용해 배치 (2차원 레이아웃) |
| Position | 요소의 위치 지정 |
| Float | 요소를 좌우로 배치하거나 감싸게 함 |

- Layout (레이아웃): 웹페이지의 콘텐츠와 요소를 일정한 구조와 규칙에 따라 배치하는 것
- Responsive Layout: 화면 크기에 따라 변하는 레이아웃

## 내 포트폴리오의 시맨틱 구조

### `<header>`: 맨 위 머리 부분

- 사이트 이름이나 로고
- `<nav>` 메뉴 (소개, 기술, 프로젝트, 연락처로 가는 링크)
- 다크 모드 버튼

### `<main>`: 페이지의 핵심 내용 (한 페이지에 딱 1개)

그 안을 `<section>`으로 주제별로 나눠요.

- `<section id="hero">`: 첫 화면 인사 ("안녕하세요!", "나를 더 알아보기" 버튼)
- `<section id="about">`: 자기소개 (`<h2>` 제목, 프로필 이미지, 소개글)
- `<section id="skills">`: 학습 중인 기술 (HTML, CSS, JavaScript 등)
- `<section id="projects">`: 나의 프로젝트 (GitHub API로 불러온 목록)
- `<section id="contact">`: 연락처 입력 폼

### `<footer>`: 맨 아래 꼬리 부분

- 저작권 표시 (예: © 2026 dana735)
- GitHub 링크 같은 연락 정보

### 같이 알아 두면 좋은 태그

- `<nav>`: 메뉴 링크 묶음이에요. 보통 header 안에 넣어요.
- `<article>`: 혼자 떼어 놔도 말이 되는 글 한 덩어리예요. 블로그 글이나 프로젝트 카드 하나가 여기에 해당해요.
- `<aside>`: 본문과 살짝 떨어진 곁가지 내용이에요. 사이드바 같은 거예요.

### 뼈대 한눈에 보기

```html
<body>
  <header>
    <nav>메뉴</nav>
  </header>
  <main>
    <section id="hero">...</section>
    <section id="about">...</section>
    <section id="skills">...</section>
    <section id="projects">...</section>
    <section id="contact">...</section>
  </main>
  <footer>...</footer>
</body>
```

## 인터랙티브 UI

**인터랙티브 UI**는 사용자가 누르거나 입력하는 등 행동을 하면 화면이 반응하는 화면 요소예요.
그냥 보기만 하는 글이나 사진은 인터랙티브가 아니고, 내가 뭔가를 했을 때 바뀌면 인터랙티브예요.

내 포트폴리오에 있는 예

- 다크 모드 버튼: 누르면 화면 색이 바뀜
- 메뉴: 누르면 해당 부분으로 이동, 모바일에서는 햄버거 메뉴가 열리고 닫힘
- "나를 더 알아보기" 버튼: 누르면 소개 부분으로 내려감
- 연락처 입력 폼: 입력하고 보내면 결과가 나타남
- 맨 위로 버튼(↑): 스크롤하면 나타나고, 누르면 맨 위로 올라감
- 스크롤 효과: 내려가면 각 섹션이 스르륵 나타남 (`reveal visible`)

누가 뭘 맡는지

- HTML: 버튼, 입력칸 같은 재료를 만듦
- CSS: 마우스를 올리면 색이 바뀌는 것(hover) 같은 모양 변화
- JavaScript: "누르면 → 다크 모드로 바꿔라" 같은 동작

## Flexbox와 Grid, 언제 쓸까?

- Flex: 한 줄로 정리 (1차원, 가로 또는 세로)
- Grid: 표처럼 가로세로 둘 다 정리 (2차원)

### Flex를 쓰면 좋을 때

- 메뉴(nav)를 가로로 나란히 놓을 때
- 기술 태그를 옆으로 늘어놓고, 넘치면 다음 줄로 넘길 때 (`flex-wrap: wrap`)
- 가운데 정렬할 때 (`justify-content: center; align-items: center`)
- 헤더에서 왼쪽에 이름, 오른쪽에 메뉴를 놓을 때 (`justify-content: space-between`)

### Grid를 쓰면 좋을 때

- 프로젝트 카드를 줄 맞춰 여러 칸으로 놓을 때

```css
grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
```

이 한 줄이면 화면 크기에 맞춰 칸 수가 저절로 바뀌어요.

- 사진 갤러리
- 머리, 사이드바, 본문, 꼬리처럼 페이지 전체 영역을 나눌 때

### 고르는 기준

- 한 방향 줄만 맞추면 된다 → Flex
- 가로줄과 세로줄이 다 맞아야 한다 → Grid
- 실제로는 같이 많이 씀: 카드 배치는 Grid, 카드 안 정렬은 Flex

## 로컬 실행 주소와 배포 주소

- `127.0.0.1`과 `localhost`는 둘 다 "지금 내가 쓰는 이 컴퓨터 자신"을 뜻해요.
- `:5500`은 Live Server가 쓰는 포트(출입문 번호)예요.
- 로컬 주소는 VS Code에서 Live Server를 켜 둔 동안, 같은 컴퓨터에서만 열려요.
- 배포 주소(`dana735.github.io/...`)는 GitHub 서버에 올라가 있어서 언제 어디서나 열려요.

### 127.0.0.1은 안 되는데 localhost는 되는 이유

- `127.0.0.1`은 예전 방식인 IPv4 주소만 써요.
- `localhost`는 IPv4(127.0.0.1)와 새 방식인 IPv6(::1) 둘 다로 찾아갈 수 있어요.
- Live Server가 IPv6 쪽에서만 기다리고 있으면, localhost로만 열려요.
- 둘 다 "내 컴퓨터"라는 뜻은 같으니 되는 쪽을 쓰면 돼요.

## GitHub Pages 배포 순서

1. VS Code에서 만든 파일을 GitHub 저장소에 push
2. 저장소의 Settings → 왼쪽 메뉴 맨 아래 Pages
3. Source: Deploy from a branch
4. Branch: main, 폴더: / (root) 선택 후 Save
5. 1~2분 기다리면 "Your site is live at ..." 주소가 생김
6. Visit site를 눌러 실제 사이트 확인

참고: `index.html`은 저장소 맨 바깥(root)에 있어야 해요.

## README 작성 팁 (Markdown)

- 태그는 백틱으로 감싸야 보여요: `` `<header>` `` → `<header>`
- 줄 앞 `#` 개수로 제목 크기가 정해져요. `#`이 적을수록 글자가 커요.
- 글 바로 아랫줄에 `---`를 쓰면 윗줄이 큰 제목이 돼요. 구분선을 넣고 싶으면 `---` 위에 빈 줄을 하나 넣어요.

## DOM 선택과 이벤트 연결 (JavaScript)

`querySelector`로 DOM 요소를 고르고, `addEventListener`로 "이렇게 하면 이렇게 반응해라"를 연결해요.

### DOM이란?

브라우저가 HTML을 읽어서 만든 요소들의 목록(나무 구조)이에요. JavaScript는 이 DOM을 통해 화면을 바꿔요.

### querySelector: 요소 고르기

CSS 선택자와 똑같이 써요.

```js
document.querySelector("#scroll-top")   // id로 고르기 → #
document.querySelector(".profile-img")  // class로 고르기 → .
document.querySelector("button")        // 태그로 고르기
```

- `querySelector`: 맞는 것 중 첫 번째 하나만 골라요.
- `querySelectorAll`: 맞는 것을 전부 골라요.

### addEventListener: 반응 연결하기

```js
요소.addEventListener("이벤트 종류", 실행할 함수);
```

"이 요소에서 ○○ 일이 생기면, 이 함수를 실행해라"라는 뜻이에요.

자주 쓰는 이벤트 종류

- `click`: 클릭했을 때
- `input`: 입력칸에 글자를 쓸 때
- `submit`: 폼을 보낼 때
- `scroll`: 스크롤할 때

### 예시 1: 맨 위로 버튼

```js
// 1단계: 버튼 고르기
const topButton = document.querySelector("#scroll-top");

// 2단계: 클릭하면 맨 위로 가라고 연결
topButton.addEventListener("click", function () {
  window.scrollTo({ top: 0, behavior: "smooth" });
});
```

### 예시 2: 다크 모드 버튼

```js
const themeButton = document.querySelector("#theme-toggle");

themeButton.addEventListener("click", function () {
  document.documentElement.classList.toggle("dark");
});
```

`toggle`은 `dark` 클래스가 없으면 붙이고, 있으면 떼요. 그래서 누를 때마다 다크 모드가 켜졌다 꺼졌다 해요.

### 한 줄 정리

고르고(`querySelector`) → 연결하고(`addEventListener`) → 실행할 일을 함수 안에 적는다.

## 화살표 함수, 구조분해 할당, 배열 메서드 (JavaScript)

넷 다 코드를 더 짧고 읽기 쉽게 해 주는 도구예요.

### 화살표 함수 (Arrow Function): 함수를 짧게 쓰는 방법

```js
// 예전 방식
function add(a, b) {
  return a + b;
}

// 화살표 함수
const add = (a, b) => a + b;
```

`function` 대신 `=>`(화살표)를 써요. 한 줄이면 `return`과 `{ }`도 생략할 수 있어요.

```js
button.addEventListener("click", () => {
  alert("클릭!");
});
```

### 구조분해 할당: 묶음에서 필요한 것만 꺼내기

왜 필요해? 객체나 배열에서 값을 하나씩 꺼내면 코드가 길어지거든요.

```js
const user = { name: "dana", job: "작가", age: 50 };

// 예전 방식
const name = user.name;
const job = user.job;

// 구조분해 할당
const { name, job } = user;
```

배열은 순서대로 꺼내요.

```js
const colors = ["빨강", "파랑"];
const [first, second] = colors;  // first = "빨강"
```

### 배열 메서드: 배열을 다루는 도구 모음

배열에 붙여 쓰는 기능들이에요. 그중 제일 많이 쓰는 게 `map`과 `filter`예요.

### map: 모든 항목을 바꿔서 새 배열 만들기

왜 필요해? 데이터 목록을 화면에 보여 줄 모양으로 바꿀 때 써요.

```js
const skills = ["HTML", "CSS", "JavaScript"];

const tags = skills.map((skill) => `<span>${skill}</span>`);
// ["<span>HTML</span>", "<span>CSS</span>", "<span>JavaScript</span>"]
```

포트폴리오의 기술 태그나 GitHub 프로젝트 목록을 화면에 그릴 때 이 방식을 써요.

### filter: 조건에 맞는 것만 골라서 새 배열 만들기

왜 필요해? 필요 없는 데이터를 걸러낼 때 써요.

```js
const scores = [90, 45, 70, 30];

const passed = scores.filter((score) => score >= 60);
// [90, 70]
```

GitHub 저장소 중 설명이 있는 것만 보여 주고 싶을 때:

```js
const goodRepos = repos.filter((repo) => repo.description);
```

### 넷을 함께 쓰면

```js
const repos = [
  { name: "Portfolio", stars: 3 },
  { name: "Test", stars: 0 },
];

const names = repos
  .filter(({ stars }) => stars > 0)  // 별 있는 것만 (구조분해 사용)
  .map(({ name }) => name);          // 이름만 뽑기
// ["Portfolio"]
```

### 한 줄 정리

- 화살표 함수: 함수를 짧게
- 구조분해: 필요한 값만 쏙 꺼내기
- map: 전부 바꾸기 (개수는 그대로)
- filter: 조건으로 고르기 (개수가 줄 수 있음)

- ## fetch와 async/await (비동기 데이터)

### 비동기란?

인터넷에서 데이터를 가져오는 데는 시간이 걸려요.
그동안 화면이 멈추지 않고 다른 일을 계속하는 것이 비동기예요.
음식점에서 주문하고 기다리는 동안 다른 일을 하다가, 음식이 나오면 받는 것과 비슷해요.

### fetch: 데이터 가져오기

인터넷 주소로 "데이터 주세요" 하고 요청하는 함수예요.

```js
fetch("https://api.github.com/users/dana735/repos");
```

### async / await: 기다렸다가 받기

- `async`: "이 함수 안에는 기다리는 일이 있어요"라는 표시
- `await`: "결과가 올 때까지 여기서 기다려"라는 뜻

```js
async function loadRepos() {
  const response = await fetch("https://api.github.com/users/dana735/repos");
  const repos = await response.json();  // 받은 데이터를 JavaScript 객체로 바꾸기
  console.log(repos);
}
```

### 로딩 · 성공 · 실패 상태를 화면에 보여 주기

데이터를 가져올 때는 세 가지 상태가 있어요.

| 상태 | 언제 | 화면에 보여 줄 것 |
|---|---|---|
| 로딩 | 기다리는 중 | "불러오는 중..." |
| 성공 | 데이터가 잘 옴 | 프로젝트 목록 |
| 실패 | 인터넷 끊김, 주소 오류 등 | "불러오지 못했어요" |

`try / catch`로 성공과 실패를 나눠요.

- `try`: 일단 시도해 보는 부분
- `catch`: 실패하면 여기로 와요

```js
const list = document.querySelector("#project-list");

async function loadRepos() {
  // 1. 로딩
  list.textContent = "불러오는 중...";

  try {
    const response = await fetch("https://api.github.com/users/dana735/repos");

    if (!response.ok) {
      throw new Error("응답 오류");  // 주소가 틀리면 실패로 보내기
    }

    const repos = await response.json();

    // 2. 성공
    list.innerHTML = repos
      .map(({ name, html_url }) => `<li><a href="${html_url}">${name}</a></li>`)
      .join("");
  } catch (error) {
    // 3. 실패
    list.textContent = "프로젝트를 불러오지 못했어요. 잠시 후 다시 시도해 주세요.";
  }
}

loadRepos();
```

- `response.ok`: 응답이 정상이면 true
- `throw`: 문제가 생겼다고 알리고 catch로 보내기
- `.join("")`: map으로 만든 배열을 하나의 글로 이어 붙이기

### 왜 상태를 보여 줘야 할까?

아무 표시가 없으면 사용자는 고장 난 건지, 기다려야 하는지 알 수 없어요.
"불러오는 중"과 "실패" 안내가 있어야 사용자가 안심하고 기다리거나 다시 시도할 수 있어요.

### 한 줄 정리

fetch로 요청하고 → await로 기다리고 → try는 성공, catch는 실패를 화면에 보여 준다.
## try / catch와 파이썬 try / except 비교

파이썬의 `try / except`와 JavaScript의 `try / catch`는 같은 역할이에요. 이름만 달라요.
둘 다 "일단 해 보고, 실패하면 이렇게 해라"라는 뜻이에요.

### 나란히 보기

파이썬

```python
try:
    result = 10 / 0
except Exception:
    print("실패했어요")
finally:
    print("항상 실행돼요")
```

JavaScript

```js
try {
  const response = await fetch("https://api.github.com/users/dana735/repos");
} catch (error) {
  console.log("실패했어요");
} finally {
  console.log("항상 실행돼요");
}
```

### 역할 비교

| 역할 | 파이썬 | JavaScript |
|---|---|---|
| 일단 해 보기 | `try` | `try` |
| 실패하면 | `except` | `catch` |
| 성공했을 때만 | `else` | (없음, try 안에 씀) |
| 성공이든 실패든 항상 | `finally` | `finally` |

### finally 활용 예시

성공하든 실패하든 마지막에 꼭 한 번 실행돼요.
데이터 불러오기에서는 "불러오는 중" 글자를 숨길 때 써요.

```js
try {
  // 데이터 불러오기
} catch (error) {
  // 실패 안내
} finally {
  loadingText.style.display = "none";
}
```

### 모양 차이

- 파이썬: 콜론(`:`)과 들여쓰기로 구역을 나눠요.
- JavaScript: 중괄호(`{ }`)로 구역을 나눠요.

### 한 줄 정리

파이썬 `except` = JavaScript `catch`, `finally`는 둘 다 항상 실행된다.

## 이벤트 → 상태 변경 → DOM 업데이트

하나의 기능은 보통 이 세 단계가 이어져서 만들어져요.

1. 이벤트: 사용자가 뭔가를 해요 (클릭, 입력 등)
2. 상태 변경: 프로그램이 기억하는 값(상태, state)이 바뀌어요
3. DOM 업데이트: 바뀐 값에 맞게 화면을 다시 그려요

전등 스위치에 비유하면

- 스위치를 누른다 → 이벤트
- 전등이 "켜짐"으로 바뀐다 → 상태 변경
- 방이 밝아진다 → 화면 업데이트

### 상태(state)란?

화면이 어떤 모습이어야 하는지 결정하는 "기억하고 있는 값"이에요.

- 좋아요 개수: `0`, `1`, `2` ...
- 다크 모드인지: `true` / `false`
- 데이터 불러오는 중인지: `"loading"` / `"success"` / `"error"`

### 순수 JavaScript로 만든 좋아요 버튼

```html
<button id="like-btn">좋아요 ❤️ <span id="like-count">0</span></button>
```

```js
// 상태
let count = 0;

const likeBtn = document.querySelector("#like-btn");
const likeCount = document.querySelector("#like-count");

// 1. 이벤트
likeBtn.addEventListener("click", () => {
  // 2. 상태 변경
  count = count + 1;

  // 3. DOM 업데이트 (화면 바꾸기는 내가 직접!)
  likeCount.textContent = count;
});
```

순수 JavaScript에서는 상태를 바꾼 뒤 화면 바꾸기(3단계)도 내가 직접 해야 해요.
기능이 많아지면 "어디를 바꿔야 하지?" 하고 놓치기 쉬워요.

## 리액트(React)의 상태와 렌더링 흐름 기초

리액트는 3단계(화면 바꾸기)를 대신 해 주는 도구예요.
나는 상태만 바꾸면, 리액트가 알아서 화면을 다시 그려 줘요.

### 렌더링이란?

상태에 맞게 화면을 그리는 것이에요.
상태가 바뀌면 리액트가 다시 렌더링해서 화면을 새로 그려요.

### useState: 리액트에서 상태 만들기

```js
const [count, setCount] = useState(0);
```

- `count`: 지금 상태 값 (처음엔 0)
- `setCount`: 상태를 바꾸는 함수
- `useState(0)`: 처음 값을 0으로 시작

이 줄은 앞에서 배운 구조분해 할당이에요!

### 리액트로 만든 좋아요 버튼

```jsx
import { useState } from "react";

function LikeButton() {
  const [count, setCount] = useState(0);

  return (
    <button onClick={() => setCount(count + 1)}>
      좋아요 ❤️ {count}
    </button>
  );
}
```

흐름

1. 이벤트: 버튼 클릭 (`onClick`)
2. 상태 변경: `setCount(count + 1)`
3. 렌더링: 리액트가 알아서 `{count}` 부분을 새 숫자로 다시 그림

### 꼭 기억할 규칙

- 상태는 반드시 `setCount` 같은 set 함수로 바꿔야 해요.
- `count = count + 1`처럼 직접 바꾸면 리액트가 눈치채지 못해서 화면이 안 바뀌어요.

### 순수 JavaScript와 리액트 비교

| 단계 | 순수 JavaScript | 리액트 |
|---|---|---|
| 이벤트 | `addEventListener("click", ...)` | `onClick={...}` |
| 상태 변경 | `count = count + 1` | `setCount(count + 1)` |
| 화면 업데이트 | `textContent = count` 내가 직접 | 리액트가 자동으로 다시 렌더링 |

### 한 줄 정리

이벤트가 상태를 바꾸고, 상태가 화면을 결정한다. 리액트에서는 상태만 바꾸면 화면은 리액트가 그려 준다.

## 순수 JavaScript로 리액트처럼 만들기 (state + render)

과제에서는 순수 HTML, CSS, JavaScript만 써요.
리액트의 생각 방식(상태가 바뀌면 화면을 다시 그린다)은 순수 JavaScript로도 똑같이 만들 수 있어요.

### 방법

1. 상태를 객체 하나에 모아 둬요 (`state`)
2. 상태를 보고 화면을 그리는 함수를 하나 만들어요 (`render`)
3. 이벤트가 생기면 상태를 바꾸고 → `render()`를 불러요

### 예시: 좋아요 버튼

```html
<button id="like-btn">좋아요 ❤️ <span id="like-count">0</span></button>
```

```js
// 1. 상태를 한곳에 모으기
const state = {
  count: 0,
};

const likeBtn = document.querySelector("#like-btn");
const likeCount = document.querySelector("#like-count");

// 2. 상태를 보고 화면을 그리는 함수
function render() {
  likeCount.textContent = state.count;
}

// 3. 이벤트 → 상태 변경 → render()
likeBtn.addEventListener("click", () => {
  state.count = state.count + 1;
  render();
});

render();  // 처음 화면 그리기
```

### 예시: 데이터 불러오기 상태 (로딩 · 성공 · 실패)

```js
const state = {
  status: "loading",  // "loading" | "success" | "error"
  repos: [],
};

const list = document.querySelector("#project-list");

function render() {
  if (state.status === "loading") {
    list.textContent = "불러오는 중...";
  } else if (state.status === "error") {
    list.textContent = "프로젝트를 불러오지 못했어요.";
  } else {
    list.innerHTML = state.repos
      .map(({ name, html_url }) => `<li><a href="${html_url}">${name}</a></li>`)
      .join("");
  }
}

async function loadRepos() {
  state.status = "loading";
  render();

  try {
    const response = await fetch("https://api.github.com/users/dana735/repos");
    if (!response.ok) throw new Error("응답 오류");
    state.repos = await response.json();
    state.status = "success";
  } catch (error) {
    state.status = "error";
  }

  render();
}

loadRepos();
```

### 이렇게 하면 좋은 점

- 화면을 바꾸는 코드가 `render()` 한곳에만 있어서 헷갈리지 않아요.
- 상태만 보면 지금 화면이 어떤 모습인지 알 수 있어요.
- 나중에 리액트를 배우면 `render()`를 리액트가 대신 해 주는 것뿐이라 금방 이해돼요.

### 리액트와 비교

| 단계 | 순수 JavaScript (state + render) | 리액트 |
|---|---|---|
| 상태 | `state` 객체 | `useState` |
| 상태 변경 | `state.count = ...` | `setCount(...)` |
| 화면 다시 그리기 | `render()` 직접 호출 | 리액트가 자동으로 |

### 한 줄 정리

상태를 한곳에 모으고, 바뀔 때마다 `render()`를 부르면 순수 JavaScript로도 리액트처럼 만들 수 있다.


## 인터랙션 구현: 햄버거 메뉴 토글, 스크롤 탑 버튼

인터랙션 구현은 사용자가 뭔가를 하면 화면이 반응하게 만드는 것이에요.
순서는 늘 같아요: 이벤트 → 상태 변경 → 화면(DOM) 업데이트

## 햄버거 메뉴 토글

### 햄버거 메뉴란?

모바일처럼 화면이 좁을 때 메뉴를 숨겨 두고, ☰ 버튼(줄 세 개, 햄버거 모양)을 누르면 열리고 다시 누르면 닫히는 메뉴예요.
토글(toggle)은 켜고 끄기를 번갈아 하는 것이에요.

### HTML

```html
<header>
  <button id="menu-btn" aria-label="메뉴 열기" aria-expanded="false">☰</button>
  <nav id="menu">
    <a href="#about">소개</a>
    <a href="#skills">기술</a>
    <a href="#projects">프로젝트</a>
    <a href="#contact">연락처</a>
  </nav>
</header>
```

- `aria-label`: 화면을 읽어 주는 프로그램에 버튼의 뜻을 알려 줘요.
- `aria-expanded`: 메뉴가 열렸는지(true) 닫혔는지(false) 알려 줘요.

### CSS

```css
#menu-btn {
  display: none;  /* 넓은 화면에서는 버튼 숨김 */
}

@media (max-width: 768px) {
  #menu-btn {
    display: block;  /* 좁은 화면에서만 버튼 보이기 */
  }

  #menu {
    display: none;  /* 메뉴는 처음엔 숨김 */
    flex-direction: column;
  }

  #menu.open {
    display: flex;  /* open 클래스가 붙으면 보이기 */
  }
}
```

### JavaScript

```js
const menuBtn = document.querySelector("#menu-btn");
const menu = document.querySelector("#menu");

menuBtn.addEventListener("click", () => {
  const isOpen = menu.classList.toggle("open");  // 붙이거나 떼기
  menuBtn.setAttribute("aria-expanded", isOpen);
  menuBtn.textContent = isOpen ? "✕" : "☰";     // 아이콘 바꾸기
});
```

- `classList.toggle("open")`: open이 없으면 붙이고, 있으면 떼요. 붙었으면 true를 돌려줘요.
- `isOpen ? "✕" : "☰"`: 열렸으면 ✕, 닫혔으면 ☰ (삼항 연산자: 조건 ? 참일 때 : 거짓일 때)

### 메뉴 링크를 누르면 메뉴 닫기

```js
menu.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    menu.classList.remove("open");
    menuBtn.setAttribute("aria-expanded", false);
    menuBtn.textContent = "☰";
  });
});
```

## 스크롤 탑 버튼 (맨 위로 버튼)

### 스크롤 탑 버튼이란?

아래로 많이 내려가면 ↑ 버튼이 나타나고, 누르면 맨 위로 부드럽게 올라가는 버튼이에요.

### HTML

```html
<button id="scroll-top" type="button" aria-label="맨 위로 이동">↑</button>
```

### CSS

```css
#scroll-top {
  position: fixed;   /* 화면에 고정 */
  right: 20px;
  bottom: 20px;
  opacity: 0;        /* 처음엔 투명 */
  pointer-events: none;  /* 안 보일 땐 클릭 안 되게 */
  transition: opacity 0.3s;  /* 부드럽게 나타나기 */
}

#scroll-top.show {
  opacity: 1;
  pointer-events: auto;
}
```

### JavaScript

```js
const topBtn = document.querySelector("#scroll-top");

// 스크롤할 때마다: 300px보다 내려가면 버튼 보이기
window.addEventListener("scroll", () => {
  topBtn.classList.toggle("show", window.scrollY > 300);
});

// 누르면 맨 위로 부드럽게 이동
topBtn.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});
```

- `window.scrollY`: 지금 얼마나 내려왔는지 (px)
- `classList.toggle("show", 조건)`: 조건이 true면 붙이고, false면 떼요.
- `behavior: "smooth"`: 순간이동하지 않고 부드럽게 올라가요.

## 두 기능의 공통 패턴

| 단계 | 햄버거 메뉴 | 스크롤 탑 버튼 |
|---|---|---|
| 이벤트 | 버튼 `click` | 창 `scroll`, 버튼 `click` |
| 상태 | 메뉴 열림/닫힘 | 300px보다 내려왔는지 |
| 화면 업데이트 | `open` 클래스 붙이고 떼기 | `show` 클래스 붙이고 떼기 |

### 한 줄 정리

JavaScript는 클래스만 붙였다 뗐다 하고, 보이고 숨기는 모양은 CSS가 맡는다.

## 비동기 호출 (동기와 비교)

비동기 호출은 결과를 기다리는 동안 다른 일을 멈추지 않고 계속하는 방식의 요청이에요.

### 음식점에 비유하면

- 동기 호출: 주문하고 음식이 나올 때까지 카운터 앞에 꼼짝 않고 서 있어요. 그동안 아무것도 못 해요.
- 비동기 호출: 주문하고 진동벨을 받아서 자리에 가 있어요. 그동안 다른 일을 하다가, 벨이 울리면 음식을 받아요.

### 웹페이지에서는

- 동기 방식이라면 GitHub 프로젝트 목록이 올 때까지 페이지 전체가 멈춰서 스크롤도, 버튼도 안 돼요.
- 비동기 방식이라 기다리는 동안에도 스크롤, 메뉴, 다크 모드가 정상 작동하고, 목록이 도착하면 그 부분만 채워져요.

### 코드에서는

- `async`(어싱크): "이 함수 안에 기다리는 일이 있어요" (진동벨 받기)
- `await`(어웨이트): "결과가 올 때까지 여기서만 기다려" (벨 울리면 받기)

### 엔드포인트

데이터를 받으러 가는 정확한 주소예요.

```
https://api.github.com/users/{username}/repos
```

`{username}` 자리에 내 GitHub 아이디를 넣어요. user가 아니라 users(s 붙음)예요.

### 한 줄 정리

비동기 호출은 기다리는 동안 화면이 멈추지 않게 하는 요청 방식이다.




