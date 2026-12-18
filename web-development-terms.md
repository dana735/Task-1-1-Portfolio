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

