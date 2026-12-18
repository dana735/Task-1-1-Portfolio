🌐 Web Development Terms

웹 개발을 공부하면서 알아두면 좋은 기본 용어 정리

1. HTML

웹페이지의 구조와 콘텐츠를 만드는 마크업 언어.

Semantic HTML

태그에 의미를 부여하여 웹페이지의 구조와 역할을 명확하게 표현하는 방식.

header : 머리말
nav : 내비게이션
main : 주요 콘텐츠
section : 콘텐츠 구역
article : 독립적인 콘텐츠
aside : 보조 콘텐츠
footer : 바닥글
2. CSS


인터랙티브 UI는 사용자가 누르거나 입력하는 등 행동을 하면 화면이 반응하는 화면 요소를 말해요. "인터랙티브(interactive)"가 "상호작용하는"이라는 뜻이거든요.

그냥 보기만 하는 글이나 사진은 인터랙티브가 아니에요. 내가 뭔가를 했을 때 바뀌면 인터랙티브예요.

선생님 포트폴리오에 있는 예

다크 모드 버튼: 누르면 화면 색이 바뀌어요.
메뉴: 누르면 해당 부분으로 이동하고, 모바일에서는 햄버거 메뉴가 열리고 닫혀요.
"나를 더 알아보기" 버튼: 누르면 소개 부분으로 내려가요.
연락처 입력 폼: 입력하고 보내면 결과가 나타나요.
맨 위로 버튼(↑): 스크롤하면 나타나고, 누르면 맨 위로 올라가요.
스크롤 효과: 내려가면 각 섹션이 스르륵 나타나요. 코드에 있던 reveal visible이 이거예요.

누가 뭘 맡는지

HTML: 버튼이나 입력칸 같은 재료를 만들어요.
CSS: 마우스를 올리면 색이 바뀌는 것(hover) 같은 모양 변화를 맡아요.
JavaScript: "누르면 → 다크 모드로 바꿔라"처럼 반응하는 동작을 맡아요.

한마디로, 사용자와 주고받는 화면이 인터랙티브 UI예요.

웹페이지의 디자인과 스타일을 담당하는 언어.

주요 개념
Selector : 선택자
Property : 속성
Value : 속성값
Class : 클래스
ID : 아이디
Margin : 바깥 여백
Padding : 안쪽 여백
Border : 테두리
3. Layout

웹페이지의 요소를 일정한 구조와 규칙에 따라 배치하는 것.

Flexbox : 1차원 레이아웃
Grid : 2차원 레이아웃
Position : 요소의 위치 지정
Responsive Layout : 반응형 레이아웃
4. UI 구성 용어
Header : 웹페이지 상단 영역
Hero Section : 웹페이지의 대표 메시지와 이미지를 보여주는 영역
Main : 주요 콘텐츠 영역
Sidebar : 사이드 영역
Footer : 웹페이지 하단 영역
5. JavaScript

웹페이지에 동적인 기능과 상호작용을 추가하는 프로그래밍 언어.
HTML에서 **시맨틱 태그(Semantic Tag)**는 태그 이름만 봐도 그 안에 어떤 내용이 들어가는지 의미를 알 수 있는 태그예요.

헤더(header), 푸터(footer) 말고도 다양한 예시가 있어요!

HTML 시맨틱 태그 예시
1. <nav> — 내비게이션

메뉴나 페이지 이동 링크를 담는 영역

Rotating Navbar Animation | Interactive Navigation UI by Farhad Ahmed on Dribbble
 
dribbble.com
2. <main> — 주요 콘텐츠

웹페이지에서 가장 핵심이 되는 내용

3. <section> — 구역

주제별로 콘텐츠를 나누는 영역
핵심 정리!

<header> : 머리말

<nav> : 메뉴

<main> : 주요 내용

<section> : 콘텐츠 구역

<article> : 독립적인 글

<aside> : 부가 내용

<footer> : 바닥글
<div>는 특별한 의미가 없는 일반적인 영역을 나누는 태그이고, 시맨틱 태그는 역할과 의미가 명확한 태그라는 차이가 있어요!

📚 Semantic HTML (시맨틱 HTML)

HTML 태그에 의미를 부여하여 콘텐츠의 구조와 역할을 명확하게 표현하는 방식

시맨틱 태그 종류
태그	의미	설명
<header>	머리말	페이지나 영역의 제목 및 소개
<nav>	내비게이션	메뉴 및 페이지 이동 링크
<main>	주요 콘텐츠	페이지의 핵심 내용
<section>	구역	주제별 콘텐츠 영역
<article>	독립 콘텐츠	게시글, 뉴스 기사 등
<aside>	보조 콘텐츠	사이드바, 관련 정보
<footer>	바닥글	저작권, 연락처 등
<figure>	독립적인 콘텐츠	이미지, 도표 등
<figcaption>	설명	이미지나 도표의 설명
<time>	날짜 및 시간	날짜와 시간 정보
시맨틱 태그를 사용하는 이유
HTML 문서의 구조와 의미를 명확하게 표현
웹 접근성 향상에 도움
검색엔진이 콘텐츠 구조를 이해하는 데 도움

HTML은 HyperText Markup Language의 약자로, 웹페이지의 구조와 내용을 만드는 마크업 언어예요.

쉽게 말하면 웹사이트의 뼈대를 만드는 역할을 해요.

HTML의 주요 역할
제목 만들기: <h1>

문단 만들기: <p>

이미지 넣기: <img>

링크 만들기: <a>

목록 만들기: <ul>, <li>

콘텐츠 구조 만들기: <header>, <main>, <footer

README에 정리할 HTML 기초 개념
HTML이란?

HTML 기본 문서 구조

HTML 태그와 요소의 차이

시맨틱 태그(Semantic Tags)

블록 요소와 인라인 요소

HTML 속성(Attribute)

각 태그의 의미
태그

설명

<!DOCTYPE html>

HTML5 문서 선언

<html>

HTML 문서의 시작과 끝

<head>

문서의 정보 및 설정

<meta>

문자 인코딩 등 메타 정보

<title>

브라우저 탭 제목

<body>

실제 웹페이지에 표시되는 내용

핵심: HTML은 크게 <head>와 <body>로 나뉘어요.

<head> : 웹페이지에 대한 정보

<body> : 사용자에게 보여지는 콘텐츠

웹 디자인에서 **Hero(히어로)**란 웹페이지에 접속했을 때 가장 먼저 눈에 띄는 대표 영역을 의미해요.

보통 페이지 상단에 위치하며, 서비스나 제품의 핵심 메시지를 전달하는 역할을 해요.

ero 영역에 들어가는 요소
Headline: 가장 큰 메인 제목

Subheadline: 제목을 보충하는 설명

CTA 버튼: 회원가입, 구매하기, 자세히 보기 등

Hero Image: 대표 이미지 또는 일러스트

Background: 배경색이나 배경 이미지

Hero와 Semantic의 차이
용어

의미

Hero

웹페이지의 대표적인 상단 영역

Semantic

HTML 요소가 가진 의미와 역할

Header

페이지 상단의 머리말 영역

Main

페이지의 주요 콘텐츠 영역

. CSS의 주요 역할
색상 변경

글꼴 및 글자 크기 설정

배경 디자인

여백 및 간격 조절

요소의 위치와 정렬

화면 크기에 따른 반응형 디자인

2. HTML과 CSS 비교
HTML (구조)

안녕하세요!
웹 개발을 공부하고 있어요.

시작하기 버튼

CSS (디자인)

안녕하세요!
웹 개발을 공부하고 있어요.

시작하기

4. CSS 용어 정리
README에 다음 개념들도 정리해 두면 좋아요.

Selector (선택자)

Property (속성)

Value (속성값)

Class (클래스)

ID (아이디)

Margin (바깥 여백)

Padding (안쪽 여백)

Border (테두리)

Flexbox (플렉스 레이아웃)

Grid (그리드 레이아웃)

Responsive Design (반응형 디자인)

Pseudo-class (가상 클래스)

한 줄 요약

HTML = 구조

CSS = 디자인

JavaScript = 기능과 동작

이 세 가지가 웹 개발의 기본이에요!

*레이아웃(Layout)**은 웹페이지에서 여러 요소를 어떤 위치와 형태로 배치할지 정하는 것을 의미해요.

쉽게 말하면 웹사이트의 전체적인 배치와 구성이에요.

일반적인 웹페이지 레이아웃은 다음과 같이 구성돼요.

Header: 페이지 상단

Navigation: 메뉴 영역

Hero: 대표 콘텐츠 영역

Main: 주요 콘텐츠

Sidebar: 사이드 영역

Footer: 페이지 하단

2. CSS 레이아웃의 주요 종류
종류

설명

Flexbox

요소를 가로나 세로 방향으로 배치

Grid

행과 열을 이용해 배치

Position

요소의 위치 지정

Float

요소를 좌우로 배치하거나 감싸게 함


Layout (레이아웃)

웹페이지의 콘텐츠와 요소를 일정한 구조와 규칙에 따라 배치하는 것.

Flexbox: 1차원 레이아웃

Grid: 2차원 레이아웃

Responsive Layout: 화면 크기에 따라 변하는 레이아웃

header>: 맨 위 머리 부분

사이트 이름이나 로고
<nav> 메뉴 (소개, 기술, 프로젝트, 연락처로 가는 링크)
다크 모드 버튼

<main>: 페이지의 핵심 내용 (한 페이지에 딱 1개)
그 안을 <section>으로 주제별로 나눠요.

<section id="hero">: 첫 화면 인사 ("안녕하세요!", "나를 더 알아보기" 버튼)
<section id="about">: 자기소개 (<h2> 제목, 프로필 이미지, 소개글)
<section id="skills">: 학습 중인 기술 (HTML, CSS, JavaScript 등)
<section id="projects">: 나의 프로젝트 (GitHub API로 불러온 목록)
<section id="contact">: 연락처 입력 폼

<footer>: 맨 아래 꼬리 부분

저작권 표시 (예: © 2026 dana735)
GitHub 링크 같은 연락 정보

같이 알아 두면 좋은 태그

<nav>: 메뉴 링크 묶음이에요. 보통 header 안에 넣어요.
<article>: 혼자 떼어 놔도 말이 되는 글 한 덩어리예요. 블로그 글이나 프로젝트 카드 하나가 여기에 해당해요.
<aside>: 본문과 살짝 떨어진 곁가지 내용이에요. 사이드바 같은 거예요.

뼈대 한눈에 보기

html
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









