# Task-1-1-Portfolio

## Task 1-1. 나를 소개하는 웹페이지 처음부터 만들기

반응형 자기소개 포트폴리오 웹페이지 제작

[📚 나의 공부 노트 보기 (공부용 추가 페이지)](https://dana735.github.io/Task-1-1-Portfolio/study.html)


---

## 1. 프로젝트 소개

순수 HTML, CSS, JavaScript를 활용하여
반응형 자기소개 포트폴리오 웹사이트를 제작하는 프로젝트입니다.

각 기능을 단계별로 구현하고 실행 및 테스트를 진행하며,
학습 과정과 실행 결과를 기록합니다.

## 2. 학습 목표

- HTML 시맨틱 태그와 웹페이지 구조 이해
- CSS Flexbox, Grid 및 반응형 디자인 이해
- JavaScript DOM 조작 및 이벤트 처리 이해
- GitHub API 연동과 비동기 처리 이해
- 이벤트 → 상태 변경 → 화면 업데이트 흐름 이해
- GitHub Pages를 활용한 웹사이트 배포

## 3. 개발 환경 및 제약사항

### 개발 환경

- HTML5
- CSS
- JavaScript (ES6+)
- VS Code
- Live Server
- Git 및 GitHub
- GitHub API
- GitHub Pages
- Chrome

### 제약사항

- 순수 HTML, CSS, JavaScript 사용
- React, Vue, jQuery, Bootstrap, Tailwind CSS 등 외부 라이브러리 사용 금지
- var 대신 const, let 사용
- onclick 대신 addEventListener 사용
- 인라인 스타일 사용 금지

## 4. 프로젝트 파일 구조

### 현재 파일 구조


```text
Task-1-1-Portfolio/
├── index.html
├── css/
│   └── style.css
├── js/
│   └── script.js
├── images/
│   ├── profile.svg
│   ├── HTML 실행 및 테스트 캡처
│   ├── CSS 실행 및 테스트 캡처
│   ├── JavaScript 실행 및 테스트 캡처
│   └── 최종 반응형 화면 캡처
└── README.md
```


### 파일별 역할


| 파일 및 폴더 | 역할 |
|---|---|
| index.html | 웹페이지 기본 구조 및 콘텐츠 |
| css/style.css | 디자인, 반응형 레이아웃 및 다크 모드 스타일 |
| js/script.js | 사용자 이벤트 처리, 상태 관리 및 GitHub API 연동 |
| images/ | 프로필 이미지 및 기능별 실행·테스트 증빙 자료 |
| README.md | 프로젝트 소개, 구현 결과 및 테스트 기록 |
#### HTML, CSS, JavaScript의 기본 역할과 분리 이유

- **HTML (`index.html`) — 구조와 콘텐츠**  
  집의 기둥과 벽처럼 웹페이지의 기본 뼈대를 만드는 역할을 한다. 제목, 본문, 이미지, 버튼 등의 요소를 구성하며, 본 프로젝트에서는 자기소개, 기술 역량, 프로젝트, 연락처 영역을 구성한다.

- **CSS (`css/style.css`) — 디자인과 배치**  
  집의 벽지와 가구 배치 등 인테리어처럼 웹페이지를 꾸미는 역할을 한다. 색상, 글자 크기, 여백, 요소의 배치 등을 결정하며, 본 프로젝트에서는 반응형 레이아웃, 다크 모드 스타일, 카드 디자인 등을 구현한다.

- **JavaScript (`js/script.js`) — 동작과 기능 실행**  
  스위치를 누르면 전등이 켜지고 꺼지는 것처럼 사용자의 행동에 반응하여 웹페이지의 기능을 실행하는 역할을 한다. 본 프로젝트에서는 메뉴 열기와 닫기, 다크 모드 전환, 폼 검증, 상태 관리 및 GitHub API 연동 등을 담당한다.

**파일을 분리하는 이유**

HTML은 구조, CSS는 디자인, JavaScript는 동작을 담당하도록 역할을 분리하였다. 이를 통해 가독성을 높이고 오류의 원인을 쉽게 파악할 수 있으며, 유지보수와 기능 확장이 편리해진다.

현재 HTML 기본 구조, CSS 디자인 및 JavaScript 주요 기능 구현을 완료하였습니다.

GitHub API 연동, 예외 처리 및 화면 크기별 반응형 배치 테스트를 진행하였습니다.

GitHub Pages 배포를 완료하였으며, 실제 배포 환경에서 주요 기능이 정상적으로 작동하는 것을 확인하였습니다.

## 5. 주요 기능 및 구현 현황


| 기능 | 구현 상태 |
|---|---|
| 시맨틱 HTML 기본 구조 | ✅ 완료 |
| 메뉴 및 내부 링크 | ✅ 완료 |
| Hero 및 CTA 링크 | ✅ 완료 |
| 자기소개 및 SVG 프로필 이미지 | ✅ 완료 |
| 학습 기술 목록 | ✅ 완료 |
| 프로젝트 표시 영역 | ✅ 완료 |
| 문의 폼 기본 구조 | ✅ 완료 |
| Footer 및 GitHub 외부 링크 | ✅ 완료 |
| 외부 CSS 및 JavaScript 연결 | ✅ 완료 |
| CSS 변수 및 기본 스타일 | ✅ 완료 |
| Flexbox 레이아웃 | ✅ 완료 |
| Grid 레이아웃 및 프로젝트 카드 | ✅ 완료 |
| 영역별 디자인 | ✅ 완료 |
| Hover 및 Transition | ✅ 구현 완료 |
| 모바일 반응형 레이아웃 | ✅ 완료 |
| 햄버거 메뉴 열기 및 닫기 | ✅ 완료 |
| 다크 모드 전환 | ✅ 완료 |
| localStorage 테마 상태 저장 | ✅ 완료 |
| 부드러운 스크롤 | ✅ 완료 |
| 스크롤 탑 버튼 | ✅ 완료 |
| 내비게이션 배경 변경 | ✅ 완료 |
| 스크롤 등장 애니메이션 | ✅ 완료 |
| 문의 폼 필수 입력 및 이메일 검사 | ✅ 완료 |
| 문의 폼 전송 시뮬레이션 | ✅ 완료 |
| GitHub API 연동 | ✅ 완료 |
| 프로젝트 카드 자동 생성 | ✅ 완료 |
| 로딩 상태 표시 | ✅ 테스트 완료 |
| API 성공 및 오류 상태 처리 | ✅ 테스트 완료 |
| API 404 오류 처리 | ✅ 테스트 완료 |
| API 403 오류 처리 | ✅ 모의 테스트 완료 |
| 빈 데이터 처리 | ✅ 모의 테스트 완료 |
| API 다시 시도 및 정상 복구 | ✅ 테스트 완료 |
| 상태 변경 및 화면 업데이트 | ✅ 완료 |
| 다크 모드 링크 가독성 개선 | ✅ 완료 |
| 헤더 영역 제목 가림 문제 개선 | ✅ 완료 |
| 400px 모바일 화면 검증 | ✅ 완료 |
| 768px 태블릿 화면 검증 | ✅ 완료 |
| 1024px 데스크톱 화면 검증 | ✅ 완료 |
| GitHub Pages 배포 | ✅ 완료 및 정상 작동 확인 |
※ 문의 폼은 실제 이메일 전송이 아닌 전송 시뮬레이션입니다.

※ 403 오류와 빈 데이터는 테스트용 조건을 적용하여 검증한 후 정상 코드로 복구하였습니다.

※ Chrome 개발자 도구의 Network 탭에서 3G 환경을 설정하여 로딩 상태 표시를 검증하였습니다. 테스트 완료 후 네트워크 설정을 정상 상태로 복구하였습니다.


## 6. 실행 방법 및 배포 URL

### 로컬 실행 방법

1. VS Code에서 프로젝트 폴더 열기
2. Live Server 확장 프로그램 설치
3. index.html에서 Open with Live Server 선택
4. Chrome 브라우저에서 실행 확인

### 로컬 실행 주소

- http://127.0.0.1:5500/index.html
- http://localhost:5500/index.html

127.0.0.1 주소로 접속되지 않는 경우 localhost 주소로 접속하여 정상 실행되는 것을 확인하였습니다.

### GitHub Pages 배포

- 배포 상태: 배포 완료 및 정상 작동 확인
- 배포 URL: https://dana735.github.io/Task-1-1-Portfolio/
- 배포 방식: GitHub Pages
- 배포 브랜치: main
- 배포 경로: / (root)

GitHub Pages 설정에서 배포를 완료한 후 Visit site를 통해 실제 웹페이지에 접속하였습니다.

배포 환경에서 웹페이지의 디자인, 반응형 화면, 메뉴, 다크 모드, GitHub API 및 연락처 입력 기능이 정상적으로 작동하는 것을 확인하였습니다.

#### GitHub Pages 배포 성공

GitHub Pages에서 main 브랜치와 / (root) 경로를 설정하여 배포를 완료하였습니다.

![GitHub Pages 배포 성공](images/42_github_pages_deploy.png)

#### 실제 배포 웹페이지 접속 확인

Visit site 버튼을 클릭하여 실제 배포 주소로 접속하였으며, 웹페이지가 정상적으로 표시되고 작동하는 것을 확인하였습니다.

![실제 배포 웹페이지](images/43_github_pages_live.png)
---

## 7. 실행 결과 및 증빙 자료

### 7-1. HTML 기본 구조 구현

HTML5 시맨틱 태그를 활용하여
웹페이지의 기본 구조를 구현하였습니다.

| 영역 | 주요 구현 내용 |
|---|---|
| Header | 메뉴 및 내부 링크 |
| Hero | 첫인사 및 CTA 링크 |
| About | 자기소개 및 SVG 프로필 이미지 |
| Skills | 학습 기술 목록 |
| Projects | API 연동을 위한 표시 공간 |
| Contact | 이름, 이메일, 메시지 입력 양식 |
| Footer | 저작권 및 GitHub 외부 링크 |

### 7-2. HTML 전체 구조도

```mermaid
flowchart TD
    A[HTML 웹페이지] --> B[head]
    A --> C[body]
    C --> D[header]
    C --> E[main]
    C --> F[footer]
    D --> G[nav 메뉴]
    E --> H[Hero]
    E --> I[About]
    E --> J[Skills]
    E --> K[Projects]
    E --> L[Contact]
    F --> M[저작권 및 GitHub 링크]
```

### 7-3. 단계별 실행 및 테스트 캡처

#### 01. HTML 기본 실행

HTML5 기본 문서 구조, UTF-8 및 viewport를 설정하고
Live Server를 이용한 로컬 실행을 확인하였습니다.

![HTML 기본 실행](images/01_html_basic.png)

---

#### 02. 시맨틱 구조 구현

header, main, section, footer를 활용하여
의미 있는 웹페이지 기본 구조를 작성하였습니다.

![시맨틱 구조](images/02_html_semantic.png)

---

#### 03. Navigation — 상단 메뉴 구현

nav, ul, li, a 태그를 활용하여
웹페이지 상단 메뉴를 구성하였습니다.

![Navigation](images/03_html_navigation.png)

---

#### 04. Hero — 첫인사 및 CTA 구현

첫인사와 학습 목표를 표시하고
About 영역으로 연결되는 CTA 링크를 구현하였습니다.

![Hero](images/04_html_hero.png)

---

#### 05. Home 내부 링크 테스트

Home 메뉴를 클릭하여 Hero 영역과
주소창의 #hero 연결을 확인하였습니다.

![Home 링크](images/05_html_hero_link.png)

---

#### 06. About 내부 링크 테스트

About 메뉴와 CTA 링크를 이용하여
자기소개 영역으로 연결되는 것을 확인하였습니다.

![About 링크](images/06_html_about_link.png)

---

#### 07. About — 자기소개 및 프로필 이미지

자기소개 내용을 작성하고 직접 제작한 SVG 이미지를
상대 경로를 이용하여 표시하였습니다.

![프로필 이미지](images/07_html_profile.png)

---

#### 08. Skills — 학습 기술 목록

HTML, CSS, JavaScript, Python, Git, GitHub를
목록 형태로 구성하였습니다.

![Skills](images/08_html_skills.png)

---

#### 09. Projects — 프로젝트 표시 영역

GitHub API에서 가져올 프로젝트 정보를
표시하기 위한 기본 공간을 구현하였습니다.

실제 API 연동은 JavaScript 단계에서 진행합니다.

![Projects](images/09_html_projects.png)

---

#### 10. Contact — 연락하기 입력 양식

이름, 이메일, 메시지 입력창과 보내기 버튼을
구현하였습니다.

label의 for와 입력창의 id를 연결하여
입력창으로 초점이 이동하는 것을 확인하였습니다.

![Contact](images/10_html_contact.png)

---

#### 11. Footer — 하단 정보 구현

웹페이지 하단에 저작권 정보와
GitHub 외부 링크를 추가하였습니다.

![Footer](images/11_html_footer.png)

---

#### 11-1. GitHub 외부 링크 테스트

Footer의 GitHub 링크를 클릭하여
GitHub 프로필 페이지로 정상적으로 이동하는 것을
확인하였습니다.

![GitHub 외부 링크](images/11_1_html_github_link.png)

---

### 7-4. CSS 실행 결과

외부 CSS 파일을 연결하고 CSS 변수, Flexbox, Grid,
반응형 레이아웃을 활용하여 웹페이지를 디자인하였습니다.

#### 12. CSS 기본 스타일

:root와 CSS 변수를 활용하여 기본 배경색,
글자 색상, 글꼴 및 여백을 설정하였습니다.

![CSS 기본 스타일](images/12_css_basic.png)

---

#### 13. Navigation — Flexbox 적용

Flexbox를 활용하여 로고는 왼쪽,
메뉴는 오른쪽에 배치하였습니다.

![Navigation 디자인](images/13_css_navigation.png)

---

#### 14. Hero — 첫인사 영역 디자인

배경색, 글자 크기, 가운데 정렬 및
CTA 버튼 디자인을 적용하였습니다.

![Hero 디자인](images/14_css_hero.png)

---

#### 15. About — 자기소개 카드 디자인

max-width, border-radius, box-shadow를 활용하여
자기소개 영역을 카드 형태로 구성하였습니다.

![About 디자인](images/15_css_about.png)

---

#### 16. Skills — 기술 목록 디자인

Flexbox와 flex-wrap을 활용하여
화면 크기에 따라 기술 목록이 줄바꿈되도록 구성하였습니다.

![Skills 디자인](images/16_css_skills.png)

---

#### 17. Projects — CSS Grid 구성

Grid, auto-fit, minmax를 활용하여
반응형 프로젝트 카드 배치 규칙을 작성하였습니다.

CSS 구현 단계에서는 프로젝트 카드 배치 규칙을 작성하였으며,
이후 JavaScript API 연동을 통해 실제 프로젝트 카드 출력 및 반응형 배치 검증을 완료하였습니다.

![Projects 디자인](images/17_css_projects.png)

---

#### 18. Contact — 입력 양식 디자인

flex-direction: column을 활용하여
입력창과 버튼을 세로로 배치하였습니다.

![Contact 디자인](images/18_css_contact.png)

---

#### 19. Footer — 하단 영역 디자인

배경색, 글자 색상, 여백 및 가운데 정렬을 적용하여
웹페이지 하단 영역을 디자인하였습니다.

![Footer 디자인](images/19_css_footer.png)

---

#### 20. Hover 및 Transition 효과

마우스를 버튼 위에 올렸을 때 색상과 크기가
부드럽게 변경되도록 구현하였습니다.

버튼의 Hover 효과를 직접 확인하였으며,
JavaScript API 연동 이후 프로젝트 카드의 Hover 및 Transition 효과도 정상적으로 작동하는 것을 확인하였습니다.

![Hover 효과](images/20_css_hover.png)

---

#### 21. 반응형 웹 디자인 — 모바일 테스트

768px과 1024px을 기준으로 미디어 쿼리를 작성하였습니다.

브라우저 개발자 도구에서 400px 모바일 화면을 설정하여
글자 줄바꿈, 카드 너비 및 기술 목록의 배치 변화를 확인하였습니다.

![모바일 반응형 화면](images/21_css_responsive_mobile.png)

---

#### 22. 햄버거 메뉴 디자인

모바일 화면에서 기존 메뉴 목록을 숨기고
햄버거 버튼이 표시되도록 구현하였습니다.

메뉴 열기 및 닫기 기능은 이후 JavaScript 단계에서 구현하였으며, 정상 작동을 확인하였습니다.
![햄버거 메뉴](images/22_css_hamburger.png)

---

#### 23. 다크 모드 버튼 및 색상 규칙

CSS 변수와 data-theme 속성을 활용하여
라이트 모드와 다크 모드의 색상 규칙을 작성하였습니다.

달 모양의 테마 전환 버튼을 추가하였으며,
이후 JavaScript와 localStorage를 활용하여 색상 전환 및 테마 상태 저장 기능을 구현하고 정상 작동을 확인하였습니다.

![다크 모드 버튼](images/23_css_darkmode_button.png)

---




### 7-5. JavaScript 실행 결과

외부 JavaScript 파일을 연결하고 사용자 이벤트 처리, 상태 관리, DOM 조작 및 GitHub API 연동 기능을 구현하였습니다.

#### 24. JavaScript 파일 연결

외부 script.js 파일을 defer 속성으로 연결하고 Console에서 정상 실행을 확인하였습니다.

![JavaScript 연결](images/24_js_connection.png)

---

#### 25. 햄버거 메뉴 열기

클릭 이벤트와 classList.toggle()을 활용하여 모바일 메뉴가 열리도록 구현하였습니다.

![햄버거 메뉴 열기](images/25_js_menu_open.png)

---

#### 26. 햄버거 메뉴 닫기

햄버거 버튼을 다시 클릭하면 메뉴가 닫히는 것을 확인하였습니다.

![햄버거 메뉴 닫기](images/26_js_menu_closed.png)

---

#### 27. 부드러운 스크롤

내비게이션 메뉴를 클릭하면 해당 영역으로 부드럽게 이동하도록 구현하였습니다.

![부드러운 스크롤](images/27_js_smooth_scroll.png)

---

#### 28. 스크롤 탑 버튼

일정 거리 이상 스크롤하면 상단 이동 버튼이 나타나며, 클릭하면 페이지 맨 위로 이동합니다.

![스크롤 탑 버튼](images/28_js_scroll_top.png)

---

#### 29. 내비게이션 배경 변경

스크롤 위치에 따라 헤더의 스타일이 변경되도록 구현하였습니다.

**스크롤 이전**

![헤더 변경 이전](images/29-1_js_header_before.png)

**스크롤 이후**

![헤더 변경 이후](images/29-2_js_header_after.png)

---

#### 30. 다크 모드 및 상태 저장

data-theme 속성과 CSS 변수를 활용하여 라이트 모드와 다크 모드를 전환하였습니다.

**라이트 모드**

![라이트 모드](images/30-1_js_light_mode.png)

**다크 모드**

![다크 모드](images/30-2_js_dark_mode.png)

**새로고침 후 테마 유지**

localStorage를 활용하여 새로고침 이후에도 선택한 테마가 유지되는 것을 확인하였습니다.

![테마 상태 유지](images/30-3_js_theme_persistence.png)

---

#### 31. 스크롤 등장 애니메이션

Intersection Observer를 활용하여 화면에 진입하는 콘텐츠가 자연스럽게 나타나도록 구현하였습니다.

![스크롤 애니메이션](images/31_js_scroll_animation.png)

---

#### 32. 문의 폼 유효성 검사

이름, 이메일, 메시지의 필수 입력 여부와 이메일 형식을 검사하도록 구현하였습니다.

**필수 항목 미입력 검사**

![필수 입력 검사](images/32-1_js_form_required.png)

**잘못된 이메일 형식 검사**

![이메일 오류 검사](images/32-2_js_form_email_error.png)

**정상 입력 및 성공 메시지**

![문의 폼 성공](images/32-3_js_form_success.png)

preventDefault()를 사용하여 기본 제출 동작을 방지하였습니다.

실제 이메일 전송이 아닌 입력 검증 및 전송 시뮬레이션입니다.

---

#### 33. GitHub API 연동 및 프로젝트 카드 생성

fetch와 async/await를 활용하여 GitHub 저장소 정보를 불러왔습니다.

**API 연결 확인**

![API 연결](images/33-1_js_api_connection.png)
**API 로딩 상태 테스트**

Chrome 개발자 도구의 Network 탭에서 3G 환경을 설정하여 데이터 요청 중 로딩 안내 문구가 정상적으로 표시되는 것을 확인하였습니다.

![API 로딩 상태](images/41_js_api_loading.png)

테스트 완료 후 No throttling으로 변경하고 Disable cache를 해제하여 정상 환경으로 복구하였습니다.
**프로젝트 카드 자동 생성**

map()과 구조 분해 할당을 활용하여 저장소 이름, 설명, 사용 언어 및 GitHub 링크를 표시하였습니다.

테스트 당시 공개 저장소 6개가 정상적으로 표시되었습니다.

![프로젝트 카드](images/33-2_js_api_projects.png)

**GitHub 외부 링크 연결**

프로젝트 카드의 링크를 클릭하면 해당 GitHub 저장소가 새 탭에서 열리는 것을 확인하였습니다.

![프로젝트 외부 링크](images/33-3_js_project_link.png)

---

#### 34. API 오류 처리 및 다시 시도

try/catch를 활용하여 API 요청 실패 시 오류 안내 메시지와 다시 시도 버튼을 표시하도록 구현하였습니다.

**404 오류 테스트**

잘못된 API 주소를 일시적으로 적용하여 오류 처리 기능을 확인하였습니다.

![API 오류 처리](images/33-4_js_api_error.png)

**다시 시도 기능 테스트**

다시 시도 버튼을 클릭하면 API 요청이 다시 실행되는 것을 Console에서 확인하였습니다.

![API 다시 시도](images/34-2_js_api_retry.png)

**정상 복구 확인**

올바른 API 주소로 복구한 후 프로젝트 카드 6개가 다시 표시되는 것을 확인하였습니다.

![API 정상 복구](images/34-3_js_api_recovery.png)

---

#### 35. 빈 데이터 처리

빈 배열을 일시적으로 적용하여 프로젝트가 없는 상황을 모의 테스트하였습니다.

표시할 프로젝트가 없다는 안내 메시지가 정상적으로 나타났으며, 테스트 후 원래 코드로 복구하였습니다.

![빈 데이터 처리](images/35_js_api_empty.png)

---

#### 36. HTTP 403 오류 처리

API 접근 제한 및 요청 한도 초과에 대응하기 위한 403 오류 처리 코드를 구현하였습니다.

테스트용 조건을 일시적으로 적용하여 오류 안내와 다시 시도 기능을 검증하였습니다.

실제 서버의 403 응답이 아닌 오류 처리 분기의 모의 테스트이며, 테스트 후 정상 코드로 복구하였습니다.

![403 오류 모의 테스트](images/36_js_api_403.png)

---

#### 37. 최종 디자인 및 가독성 개선

다크 모드에서 GitHub 링크의 색상을 밝게 변경하여 가독성을 높였습니다.

또한 scroll-margin-top을 활용하여 메뉴 이동 시 영역 제목이 상단 헤더에 가려지는 문제를 개선하였습니다.

![다크 모드 가독성 개선](images/37_js_darkmode_improved.png)

---

### 7-6. 최종 반응형 화면 테스트

Chrome 개발자 도구의 반응형 화면 기능을 활용하여 화면 너비에 따른 내비게이션 및 프로젝트 카드 배치를 검증하였습니다.

| 화면 너비 | 화면 유형 | 프로젝트 카드 배치 | 결과 |
|---|---|---|---|
| 400px | 모바일 | 1열 × 6행 | 정상 |
| 768px | 태블릿 | 2열 × 3행 | 정상 |
| 1024px | 데스크톱 | 3열 × 2행 | 정상 |

#### 38. 모바일 화면 (400px)

햄버거 메뉴가 표시되며 프로젝트 카드가 한 열로 배치됩니다.

![모바일 최종 화면](images/38_final_mobile_400.png)

---

#### 39. 태블릿 화면 (768px)

일반 가로 메뉴가 표시되며 프로젝트 카드가 두 열로 배치됩니다.

![태블릿 최종 화면](images/39_final_tablet_768.png)

---

#### 40. 데스크톱 화면 (1024px)

일반 가로 메뉴가 표시되며 프로젝트 카드가 세 열로 배치됩니다.

![데스크톱 최종 화면](images/40_final_desktop_1024.png)

---

#### 최종 반응형 레이아웃 비교

| 모바일 | 태블릿 | 데스크톱 |
|---|---|---|
| 400px | 768px | 1024px |
| 1열 | 2열 | 3열 |
| 햄버거 메뉴 | 가로 메뉴 | 가로 메뉴 |

CSS Flexbox, Grid 및 미디어 쿼리를 활용하여 화면 크기에 따라 레이아웃이 자연스럽게 변경되는 것을 확인하였습니다.

---

## 8. 테스트 및 요구사항 충족 여부

### 8-1. HTML 테스트 결과

| 테스트 항목 | 결과 |
|---|---|
| Live Server 로컬 실행 | 정상 |
| HTML 기본 구조 출력 | 정상 |
| Home 내부 링크 | 정상 |
| About 내부 링크 | 정상 |
| Hero CTA 링크 | 정상 |
| SVG 프로필 이미지 출력 | 정상 |
| Skills 목록 출력 | 정상 |
| Projects 기본 영역 출력 | 정상 |
| Contact 입력 양식 출력 | 정상 |
| label과 입력창 연결 | 정상 |
| GitHub 외부 링크 연결 | 정상 |

### 8-2. CSS 테스트 결과

| 테스트 항목 | 결과 |
|---|---|
| 외부 CSS 파일 연결 | 정상 |
| CSS 변수 및 기본 스타일 적용 | 정상 |
| Navigation Flexbox 배치 | 정상 |
| Hero 및 CTA 디자인 | 정상 |
| About 카드 디자인 | 정상 |
| Skills 목록 및 줄바꿈 | 정상 |
| Projects Grid 배치 규칙 | 카드 출력 및 반응형 배치 검증 완료 |
| Contact 입력 양식 디자인 | 정상 |
| Footer 디자인 | 정상 |
| 버튼 Hover 효과 | 정상 |
| 데스크톱 화면 출력 | 정상 |
| 400px 모바일 화면 출력 | 정상 |
| 모바일 메뉴 숨김 | 정상 |
| 햄버거 버튼 표시 | 정상 |
| 다크 모드 버튼 표시 | 정상 |

| 햄버거 메뉴 열기 및 닫기 | JavaScript 연동 후 정상 |
| 다크 모드 전환 및 유지 | JavaScript 연동 후 정상 |

### 8-3. JavaScript 테스트 결과

#### JavaScript 기능별 적용 기준값

| 기능 | 적용 기준값 | 동작 설명 |
|---|---|---|
| 스크롤 탑 버튼 | 300px 이상 | 맨 위로 이동하는 버튼 표시 |
| 헤더 배경색 변경 | 60px 이상 | 스크롤 위치에 따라 헤더 배경색 변경 |
| 스크롤 등장 애니메이션 | threshold: 0.2 | 요소의 20% 교차를 기준으로 등장 효과 적용 |

※ 위 기준값은 js/script.js의 실제 소스 코드와 대조하여 확인하였습니다.

#### 기능별 테스트 결과


| 테스트 항목 | 결과 |
|---|---|
| 외부 JavaScript 파일 연결 | 정상 |
| Console 연결 메시지 출력 | 정상 |
| 햄버거 메뉴 열기 및 닫기 | 정상 |
| 부드러운 스크롤 이동 | 정상 |
| 스크롤 탑 버튼 표시 및 이동 | 정상 |
| 스크롤에 따른 헤더 배경 변경 | 정상 |
| 라이트 모드 및 다크 모드 전환 | 정상 |
| 새로고침 후 테마 상태 유지 | 정상 |
| 스크롤 등장 애니메이션 | 정상 |
| 문의 폼 필수 입력 검사 | 정상 |
| 잘못된 이메일 형식 검사 | 정상 |
| 정상 입력 및 성공 메시지 표시 | 정상 |
| GitHub API 데이터 불러오기 | 정상 |
| 프로젝트 카드 6개 자동 생성 | 정상 |
| 프로젝트 외부 링크 연결 | 정상 |
| API 오류 안내 메시지 | 정상 |
| API 다시 시도 버튼 | 정상 |
| 다크 모드 링크 가독성 개선 | 정상 |
| 메뉴 이동 시 영역 제목 표시 | 정상 |
| 400px 모바일 화면 | 정상 |
| 768px 태블릿 화면 | 정상 |
| 1024px 데스크톱 화면 | 정상 |

### 8-4. API 예외 처리 및 정상 복구 테스트

정상적인 데이터 출력뿐만 아니라 오류 및 빈 데이터 상황에서도 적절하게 대응할 수 있도록 구현하였습니다.

| 테스트 상황 | 테스트 방법 | 결과 |
|---|---|---|
| 정상 요청 | 올바른 API 주소 사용 | 프로젝트 카드 6개 표시 |
| 로딩 상태 | Network 3G 환경 및 캐시 비활성화 | 로딩 안내 문구 정상 표시 및 캡처 완료 |
| 404 오류 | 잘못된 API 주소 적용 | 오류 메시지 표시 |
| 다시 시도 | 다시 시도 버튼 클릭 | API 재요청 확인 |
| 빈 데이터 | 빈 배열 일시 적용 | 빈 데이터 안내 표시 |
| 403 오류 | 오류 조건 강제 실행 | 오류 처리 분기 확인 |
| 정상 복구 | 원래 API 주소 및 조건 복원 | 프로젝트 카드 정상 표시 |

#### API 요청 및 상태별 처리 흐름

```mermaid
flowchart TD
    A[GitHub API 요청] --> B[로딩 메시지 표시]
    B --> C{요청 성공 여부}
    C -->|성공| D{프로젝트 존재 여부}
    C -->|실패| E[오류 안내 메시지]
    D -->|있음| F[프로젝트 카드 생성]
    D -->|없음| G[빈 데이터 안내]
    E --> H[다시 시도 버튼]
    H --> A
```

404 오류는 잘못된 API 주소를 사용하여 실제 오류 응답을 확인하였습니다.

403 오류와 빈 데이터는 해당 상황을 재현하기 위한 모의 테스트로 진행하였습니다.

모든 테스트용 코드를 정상 코드로 복구한 후 프로젝트 카드가 다시 표시되는 것을 확인하였습니다.

### 8-5. 최종 요구사항 충족 현황

| 구분 | 요구사항 | 상태 |
|---|---|---|
| HTML | HTML5 기본 문서 구조 | 완료 |
| HTML | header, nav, main, section, article, footer 사용 | 완료 |
| HTML | 주요 콘텐츠 영역 구성 | 완료 |
| HTML | 내부 링크 연결 | 완료 |
| HTML | 프로필 이미지 alt 속성 | 완료 |
| HTML | label과 id 연결 | 완료 |
| CSS | 외부 CSS 파일 연결 | 완료 |
| CSS | CSS 변수 활용 | 완료 |
| CSS | Flexbox 활용 | 완료 |
| CSS | Grid 및 auto-fit, minmax 활용 | 완료 |
| CSS | 모바일 우선 반응형 디자인 | 구현 완료 |
| CSS | 768px 및 1024px 미디어 쿼리 | 완료 |
| CSS | Hover 및 Transition | 구현 완료 |
| CSS | box-shadow 활용 | 완료 |
| CSS | 다크 모드 색상 변수 | 완료 |
| JS | 외부 JavaScript 및 defer 연결 | 완료 |
| JS | const 및 let 활용 | 구현 완료 |
| JS | DOM 요소 선택 및 조작 | 완료 |
| JS | addEventListener 이벤트 처리 | 완료 |
| JS | classList 활용 | 완료 |
| JS | 햄버거 메뉴 | 완료 |
| JS | 부드러운 스크롤 | 완료 |
| JS | 스크롤 탑 버튼 | 완료 |
| JS | 헤더 배경 변경 | 완료 |
| JS | localStorage 상태 저장 | 완료 |
| JS | Intersection Observer 활용 | 완료 |
| JS | 문의 폼 유효성 검사 | 완료 |
| JS | preventDefault 활용 | 완료 |
| JS | 화살표 함수 및 템플릿 리터럴 | 완료 |
| JS | 구조 분해 할당 및 map 활용 | 완료 |
| API | fetch 및 async/await 활용 | 완료 |
| API | try/catch 예외 처리 | 완료 |
| API | 로딩 상태 표시 | 테스트 완료 |
| API | 성공 상태 및 카드 생성 | 완료 |
| API | 오류 상태 및 다시 시도 | 완료 |
| API | 빈 데이터 처리 | 모의 테스트 완료 |
| API | HTTP 403 오류 처리 | 모의 테스트 완료 |
| 상태 관리 | 다크 모드 상태 및 화면 변경 | 완료 |
| 상태 관리 | API 상태 및 화면 변경 | 완료 |
| 상태 관리 | 문의 폼 검증 및 화면 변경 | 완료 |
| 테스트 | 모바일·태블릿·데스크톱 배치 | 완료 |
| 문서화 | README 및 실행 증빙 이미지 | 작성 완료 |
| 배포 | GitHub Pages 배포 | 완료 |

#### 테스트 및 구현 관련 참고 사항

- 순수 HTML, CSS, JavaScript를 활용하여 구현하였습니다.
- 문의 폼은 실제 이메일을 전송하지 않는 시뮬레이션입니다.
- API 요청 결과에 따라 프로젝트 카드 개수는 달라질 수 있습니다.
- 403 오류 및 빈 데이터는 모의 테스트 후 정상 코드로 복구하였습니다.
- 로딩 상태의 지연 환경 테스트와 GitHub Pages 배포 후 최종 실행 검증을 완료하였습니다.

## 9. 핵심 학습 내용

### HTML 학습 내용

- HTML5 기본 문서 구조
- 시맨틱 태그의 역할
- 부모 요소와 자식 요소
- href와 id를 이용한 내부 링크
- SVG 이미지와 상대 경로
- label과 id의 연결
- 내부 링크와 외부 링크의 차이

### CSS 학습 내용

| 핵심 개념 | 학습 내용 |
|---|---|
| 외부 CSS | HTML 구조와 디자인의 분리 |
| :root | 공통 CSS 변수 선언 |
| var() | 선언된 CSS 변수 활용 |
| 선택자 | 디자인을 적용할 요소 지정 |
| Box Model | Content, Padding, Border, Margin |
| Flexbox | 가로 또는 세로 방향의 요소 배치 |
| Grid | 행과 열을 활용한 요소 배치 |
| auto-fit, minmax | 화면 크기에 따른 유연한 카드 배치 |
| box-shadow | 그림자를 활용한 입체적 디자인 |
| border-radius | 요소의 모서리를 둥글게 표현 |
| Hover | 마우스를 올렸을 때의 스타일 변화 |
| Transition | 스타일의 부드러운 변화 |
| Media Query | 화면 크기에 따른 디자인 변경 |
| 반응형 디자인 | 다양한 화면 크기에 대응하는 레이아웃 |

### JavaScript 학습 내용

| 핵심 개념 | 학습 내용 |
|---|---|
| 외부 JavaScript | HTML 구조와 동작 코드의 분리 |
| defer | HTML 분석이 끝난 후 JavaScript 실행 |
| const, let | 변수 선언 및 데이터 관리 |
| DOM | JavaScript로 접근하고 조작할 수 있는 HTML 문서 구조 |
| querySelector | 특정 HTML 요소 선택 |
| querySelectorAll | 여러 HTML 요소 선택 |
| addEventListener | 사용자 이벤트 감지 및 처리 |
| classList | 클래스 추가, 제거 및 전환 |
| textContent | 요소의 텍스트 변경 |
| innerHTML | 요소 내부의 HTML 구조 변경 |
| 화살표 함수 | 함수를 간결하게 표현 |
| 템플릿 리터럴 | 문자열과 변수의 결합 |
| 구조 분해 할당 | 객체에서 필요한 데이터 추출 |
| map() | 배열의 각 요소를 새로운 값으로 변환 |
| forEach() | 배열의 각 요소에 작업 수행 |
| localStorage | 브라우저에 상태 저장 |
| Intersection Observer | 요소의 화면 진입 여부 감지 |
| preventDefault() | 브라우저의 기본 동작 방지 |
| 유효성 검사 | 입력값이 정해진 조건을 충족하는지 확인 |
| API | 프로그램 간 데이터를 주고받는 인터페이스 |
| fetch | 외부 서버에 데이터 요청 |
| async/await | 비동기 작업을 순서대로 읽기 쉽게 처리 |
| JSON | 데이터를 주고받기 위한 형식 |
| try/catch | 오류 발생 시 예외 처리 |
| HTTP 상태 코드 | 서버의 요청 처리 결과 확인 |
| 상태 관리 | 현재 상태에 따라 화면 변경 |
| Rendering | 데이터를 화면에 표시하는 과정 |

### 웹 개발 핵심 개념 및 구현 원리

#### 1. 시맨틱 태그(Semantic Tag)의 활용

시맨틱 태그란 콘텐츠의 역할과 의미를 나타내는 HTML 태그입니다.

일반적인 div 태그는 영역을 구분하지만, 시맨틱 태그는 해당 영역이 어떤 역할을 하는지 명확하게 전달합니다.

```mermaid
flowchart TD
    A[웹페이지 구조] --> B[일반 div 구조]
    A --> C[시맨틱 구조]
    B --> D[div / div / div]
    C --> E[header / main / footer]
    D --> F[영역의 의미를 별도로 파악]
    E --> G[태그 자체로 역할 파악]
    style B fill:#FFF0DB,color:#333
    style C fill:#DCEEFF,color:#333
    style F fill:#FFF0DB,color:#333
    style G fill:#DDF5E5,color:#333
```

| 태그 | 의미 | 과제 적용 |
|---|---|---|
| header | 상단 영역 | 웹페이지 상단 구성 |
| nav | 탐색 메뉴 | 내부 링크 및 메뉴 |
| main | 주요 콘텐츠 | 자기소개 및 프로젝트 |
| section | 주제별 영역 | About, Skills, Projects 등 |
| footer | 하단 영역 | 저작권 및 외부 링크 |

시맨틱 태그를 사용하면 코드의 가독성이 향상되며, 브라우저와 보조 기술이 문서 구조를 이해하는 데 도움이 됩니다. 또한 검색 엔진의 콘텐츠 이해에도 도움이 됩니다.

본 프로젝트에서는 단순히 화면을 구성하는 것뿐만 아니라 각 영역의 의미와 역할을 고려하여 HTML 구조를 설계하였습니다.


#### 2. Flexbox와 Grid의 배치 원리

Flexbox는 가로 또는 세로 한 방향을 중심으로 배치하는 1차원 방식이며, Grid는 행과 열을 함께 관리하는 2차원 배치 방식입니다.

```mermaid
flowchart LR
    subgraph F["Flexbox - 1차원"]
        direction LR
        A[메뉴 1] --- B[메뉴 2] --- C[메뉴 3]
    end
    subgraph G["Grid - 2차원"]
        direction TB
        D[카드 1] --- E[카드 2]
        F1[카드 3] --- G1[카드 4]
        D ~~~ F1
        E ~~~ G1
    end
    style F fill:#E3F2FD,color:#333
    style G fill:#E8F5E9,color:#333
```

| 구분 | Flexbox | Grid |
|---|---|---|
| 배치 기준 | 1차원 | 2차원 |
| 관리 방향 | 가로 또는 세로 | 행과 열 |
| 과제 적용 | 메뉴, Skills, 문의 폼 | Projects 카드 |

본 프로젝트에서는 메뉴와 같이 한 방향으로 정렬하는 영역에는 Flexbox를 사용하고, 여러 프로젝트 카드를 행과 열로 배치하는 영역에는 Grid를 사용하였습니다.


#### 3. DOM과 이벤트 처리 원리

DOM(Document Object Model)은 브라우저가 HTML 문서를 객체의 트리 구조로 표현한 것입니다.

JavaScript는 DOM을 통해 HTML 요소를 선택하고 내용을 변경하거나 사용자의 행동에 반응할 수 있습니다.

```mermaid
flowchart TD
    A[HTML 문서] --> B[브라우저가 DOM 구성]
    B --> C[JavaScript가 요소 선택]
    C --> D[사용자 이벤트 감지]
    D --> E[DOM 변경]
    E --> F[화면 업데이트]
    style A fill:#FFE5CC,color:#333
    style B fill:#DCEEFF,color:#333
    style C fill:#FFF3BF,color:#333
    style D fill:#EADCF8,color:#333
    style E fill:#DCEEFF,color:#333
    style F fill:#DDF5E5,color:#333
```

| 주요 기능 | 역할 |
|---|---|
| querySelector | HTML 요소 선택 |
| addEventListener | 사용자 이벤트 감지 및 처리 |
| classList | 클래스 추가, 제거 및 전환 |
| textContent | 요소의 텍스트 변경 |
| innerHTML | 요소 내부의 HTML 변경 |

본 프로젝트에서는 햄버거 메뉴, 다크 모드, 문의 폼 등의 기능을 구현하기 위해 DOM 조작과 이벤트 처리를 활용하였습니다.


#### 4. GitHub API와 비동기 처리 원리

API(Application Programming Interface)는 서로 다른 프로그램이 데이터를 요청하고 응답받을 수 있도록 정해 놓은 인터페이스입니다.

본 프로젝트에서는 GitHub API를 활용하여 공개 저장소 정보를 가져오고 프로젝트 카드를 동적으로 생성하였습니다.

```mermaid
flowchart TD
    A[포트폴리오 웹페이지] -->|fetch 요청| B[GitHub API]
    B --> C[GitHub 서버]
    C -->|JSON 데이터 응답| B
    B --> D[JavaScript 데이터 처리]
    D --> E[프로젝트 카드 생성]
    style A fill:#DCEEFF,color:#333
    style B fill:#FFF3BF,color:#333
    style C fill:#EADCF8,color:#333
    style D fill:#FFE5CC,color:#333
    style E fill:#DDF5E5,color:#333
```

| 용어 | 역할 |
|---|---|
| API | 프로그램 간 통신 인터페이스 |
| fetch | 서버에 데이터 요청 |
| async | 비동기 함수 선언 |
| await | 비동기 작업의 결과 대기 |
| JSON | 데이터 교환 형식 |
| map | 데이터를 새로운 배열로 변환 |
| try/catch | 예외 발생 시 오류 처리 |

비동기 처리를 사용하면 서버의 응답을 기다리는 동안에도 사용자가 웹페이지의 다른 기능을 이용할 수 있습니다.

API 요청 과정에서 로딩, 성공, 빈 데이터, 오류 상태를 구분하여 사용자에게 현재 상황을 안내하도록 구현하였습니다.

#### 5. 상태 변경과 화면 업데이트 및 localStorage

상태(State)는 프로그램이 현재 어떤 상황에 있는지를 나타내는 값이며, 렌더링(Rendering)은 그 상태를 화면에 반영하는 과정입니다.

다크 모드에서는 사용자가 버튼을 클릭하면 테마 상태가 변경되고, CSS를 통해 화면의 색상이 변경됩니다.

```mermaid
flowchart TD
    A[다크 모드 버튼 클릭] --> B[테마 상태 변경]
    B --> C[data-theme 속성 변경]
    C --> D[CSS 변수 적용]
    D --> E[화면 색상 변경]
    B --> F[localStorage에 저장]
    F --> G[새로고침 시 설정 불러오기]
    G --> C
    style A fill:#FFE5CC,color:#333
    style B fill:#FFF3BF,color:#333
    style C fill:#DCEEFF,color:#333
    style D fill:#EADCF8,color:#333
    style E fill:#DDF5E5,color:#333
    style F fill:#FADCE5,color:#333
    style G fill:#FADCE5,color:#333
```

| 개념 | 의미 |
|---|---|
| Event | 사용자의 행동 |
| State | 현재 상태 |
| Rendering | 상태를 화면에 반영 |
| localStorage | 브라우저에 데이터를 지속적으로 저장 |
| setItem | 데이터 저장 |
| getItem | 저장된 데이터 불러오기 |

본 프로젝트에서는 localStorage를 활용하여 사용자가 선택한 테마 설정이 새로고침 이후에도 유지되도록 구현하였습니다.

상태가 변경되는 것과 실제 화면이 변경되는 것은 서로 구분되는 과정이며, JavaScript와 CSS의 연결을 통해 화면에 반영됩니다.


#### 6. 로컬 실행과 GitHub Pages 배포 원리

로컬 실행은 자신의 컴퓨터에서 웹페이지를 개발하고 테스트하는 과정이며, 배포(Deployment)는 완성된 웹페이지를 다른 사용자도 인터넷을 통해 이용할 수 있도록 제공하는 과정입니다.

```mermaid
flowchart TD
    A[VS Code에서 코드 작성] --> B[Live Server로 실행 및 테스트]
    B --> C[Git add]
    C --> D[Git commit]
    D --> E[Git push]
    E --> F[GitHub 원격 저장소]
    F --> G[GitHub Pages 배포]
    G --> H[사용자가 웹페이지 접속]
    style A fill:#DCEEFF,color:#333
    style B fill:#FFF3BF,color:#333
    style F fill:#EADCF8,color:#333
    style G fill:#DDF5E5,color:#333
    style H fill:#DDF5E5,color:#333
```

| 구분 | 역할 |
|---|---|
| VS Code | 코드 작성 및 수정 |
| Live Server | 로컬 웹페이지 실행 및 테스트 |
| Git add | 커밋할 변경 사항 선택 |
| Git commit | 변경 이력 기록 |
| Git push | 원격 저장소로 변경 이력 전송 |
| GitHub | 원격 저장소 및 버전 관리 |
| GitHub Pages | 정적 웹페이지 호스팅 및 배포 |

본 프로젝트에서는 로컬 환경에서 기능을 구현하고 테스트한 후 GitHub Pages를 통해 웹페이지를 배포하였습니다.

개발, 테스트, 버전 관리, 배포로 이어지는 웹 개발의 전체 흐름을 경험하였습니다.

#### 7. addEventListener를 사용하는 이유

onclick 대신 addEventListener를 사용하는 이유는 다음과 같습니다.

| 이유 | 설명 |
|---|---|
| 이벤트 위임 | 부모 요소에서 자식 요소의 이벤트를 처리할 수 있어 동적으로 생성되는 요소도 효율적으로 관리할 수 있습니다. |
| 중복 제어 | 동일한 이벤트에 여러 처리 함수를 등록할 수 있으며, removeEventListener를 통해 불필요한 이벤트 등록을 제거할 수 있습니다. |
| 유지보수 | HTML 구조와 JavaScript 동작을 분리하여 코드 수정과 관리가 편리합니다. |

예를 들어 프로젝트 카드의 클릭 이벤트는 부모 요소를 활용한 이벤트 위임 방식으로 관리할 수 있습니다.

본 프로젝트에서는 햄버거 메뉴, 다크 모드, 스크롤 버튼, 문의 폼 등의 이벤트를 addEventListener로 등록하여 HTML 구조와 JavaScript 동작을 분리하였습니다.


#### 8. 모바일 퍼스트(Mobile First) 설계 이유

모바일 퍼스트는 작은 화면을 기본으로 설계한 후 화면 크기에 따라 레이아웃과 기능을 확장하는 방식입니다.

| 설계 이유 | 설명 |
|---|---|
| 적응 우선 | 작은 화면에서도 핵심 콘텐츠를 이용할 수 있도록 설계합니다. |
| 성능 | 모바일 환경에서 불필요한 리소스와 복잡한 구성을 줄이는 데 유리합니다. |
| 진입점 단순화 | 기본 CSS를 모바일 기준으로 작성하고 필요한 스타일만 단계적으로 추가하여 관리하기 쉽습니다. |

```mermaid
flowchart LR
    A["모바일 기본<br/>1열"] --> B["768px 이상<br/>2열"]
    B --> C["1024px 이상<br/>3열"]
    style A fill:#DCEEFF,color:#333
    style B fill:#FFF3BF,color:#333
    style C fill:#DDF5E5,color:#333
```

본 프로젝트에서는 모바일에서 프로젝트 카드를 1열로 배치하고, 768px 이상에서는 2열, 1024px 이상에서는 3열로 확장하여 화면 공간을 효율적으로 활용하였습니다.


#### 9. 중앙 STATE 객체와 상태 관리

테마, API, 폼의 상태를 하나의 STATE 객체에서 관리한다.

| 상태 | 관리하는 값 |
|---|---|
| theme | light, dark |
| api | idle, loading, success, empty, error |
| form | idle, editing, success, error |

상태를 하나의 객체로 관리하면 현재 상태를 쉽게 파악하고, 오류 추적과 유지보수가 편리해진다.

상태는 현재 상황을 기록하고, 렌더링은 그 상황을 화면에 표현하는 역할을 한다. 두 역할을 구분하면 코드의 흐름을 이해하기 쉽다.

#### 10. 클래스 기반 테마 전환과 저장소 선별

- classList.toggle()을 사용하여 dark 클래스를 추가하거나 제거한다. CSS와 JavaScript의 역할을 구분하고 테마 전환을 일관되게 관리한다.
- localStorage를 사용하여 새로고침 후에도 테마 설정을 유지한다.
- filter()로 공개 저장소를 선별한 후 map()으로 프로젝트 카드를 생성한다.
- 구조분해 할당을 사용하여 저장소 이름, 설명, 언어, 주소를 추출한다.




### 이벤트, 상태, 렌더링의 관계

JavaScript는 사용자의 행동을 감지하고, 상태를 변경한 뒤 그 결과를 화면에 반영합니다.

```mermaid
flowchart LR
    A[Event: 사용자 행동] --> B[State: 상태 변경]
    B --> C[Render: 화면 변경]
```

| 기능 | 이벤트 | 상태 변경 | 화면 반영 |
|---|---|---|---|
| 햄버거 메뉴 | 버튼 클릭 | 메뉴 열림 또는 닫힘 | 메뉴 표시 또는 숨김 |
| 다크 모드 | 테마 버튼 클릭 | 라이트 또는 다크 | 배경색과 글자색 변경 |
| 문의 폼 | 제출 버튼 클릭 | 입력값 검증 결과 | 오류 또는 성공 메시지 |
| GitHub API | 최초 실행 또는 다시 시도 | 로딩, 성공, 오류, 빈 데이터 | 상태별 화면 출력 |

### JavaScript 디버깅 경험

| 발생한 문제 | 확인 및 해결 방법 |
|---|---|
| 햄버거 메뉴 미작동 | JavaScript 코드를 CSS 파일에 잘못 입력한 것을 확인하고 올바른 파일로 이동 |
| JavaScript 전체 기능 미작동 | Console의 SyntaxError를 확인하고 수정된 파일을 저장한 후 정상 실행 확인 |
| API 404 오류 | API 주소 확인 및 정상 주소 복구 |
| API 403 오류 상황 | 오류 처리 분기를 강제로 실행하여 모의 테스트 |
| 빈 데이터 상황 | 빈 배열을 활용하여 모의 테스트 |
| 이미지 경로 오류 가능성 | 파일 이름과 확장자를 확인하고 중복 확장자 수정 |
| 다크 모드 링크 가독성 | CSS 링크 색상 개선 |
| 메뉴 이동 시 제목 가림 | scroll-margin-top을 활용하여 상단 여백 확보 |

오류가 발생했을 때 무조건 코드를 다시 작성하기보다는 Console 메시지, 파일 위치, 저장 여부 및 데이터 상태를 순서대로 확인하는 것이 중요하다는 점을 학습하였습니다.

```mermaid
flowchart TD
    A[오류 발생] --> B[Console 확인]
    B --> C[오류 파일 및 줄 번호 확인]
    C --> D[원인 파악]
    D --> E[코드 수정 및 저장]
    E --> F[브라우저 재실행]
    F --> G{정상 작동 여부}
    G -->|정상| H[테스트 및 기록]
    G -->|오류| B

```
### HTML, CSS, JavaScript의 역할

```mermaid
flowchart TD
    A[웹페이지] --> B[HTML]
    A --> C[CSS]
    A --> D[JavaScript]
    B --> E[구조와 콘텐츠]
    C --> F[디자인과 배치]
    D --> G[동작과 상태 변화]
```

HTML은 건물의 뼈대,
CSS는 인테리어와 디자인,
JavaScript는 실제로 작동하는 기능에 해당합니다.

### Flexbox와 Grid의 차이

| 구분 | Flexbox | Grid |
|---|---|---|
| 배치 방식 | 1차원 배치 | 2차원 배치 |
| 기준 | 가로 또는 세로 | 행과 열 |
| 활용 영역 | Navigation, Skills, Contact | Projects |
| 주요 목적 | 요소 정렬 및 간격 조절 | 카드 및 전체 레이아웃 구성 |

### 학습 및 검증 과정

```mermaid
flowchart TD
    A[개념 학습] --> B[코드 구현]
    B --> C[파일 저장]
    C --> D[실행 확인]
    D --> E[기능 테스트]
    E --> F[결과 캡처]
    F --> G[README 기록]
    G --> H[GitHub 업로드]
```
   


## 10. 학습 후기

HTML 기본 구조를 단계별로 구현하면서
각 태그의 역할과 웹페이지의 구성 원리를 학습하였습니다.

CSS 구현 과정에서는 HTML의 구조와 디자인을 분리하고,
CSS 변수와 선택자를 활용하는 방법을 학습하였습니다.

특히 Flexbox와 Grid의 차이를 이해하고,
Box Model을 활용한 요소의 크기와 여백 조절,
미디어 쿼리를 활용한 반응형 디자인을 학습하였습니다.

데스크톱과 모바일 화면을 비교하면서
화면 크기에 따라 레이아웃이 변화하는 원리를 확인하였습니다.

단순한 코드 작성에 그치지 않고
다음과 같은 과정을 반복하며 학습하였습니다.

- 핵심 개념 이해
- 단계별 코드 구현
- 실행 및 테스트
- 결과 화면 캡처
- README 및 상세 학습 가이드 작성
- Git을 활용한 변경 이력 관리
- GitHub 업로드

또한 교육장과 가정의 서로 다른 개발 환경에서
Git clone, pull, add, commit, push를 활용하여
프로젝트를 이어서 작업하는 방법을 익혔습니다.


JavaScript 구현 과정에서는 정적인 웹페이지에 실제 동작을 추가하면서 이벤트, 상태 관리, 화면 렌더링의 관계를 학습하였습니다.

햄버거 메뉴, 부드러운 스크롤, 스크롤 탑 버튼, 다크 모드, 테마 상태 저장, 스크롤 애니메이션 및 문의 폼 유효성 검사 기능을 구현하고 직접 테스트하였습니다.

특히 GitHub API를 활용하여 실제 저장소 데이터를 가져오고, 프로젝트 카드를 동적으로 생성하는 과정을 경험하였습니다.

정상적인 실행 결과뿐만 아니라 오류 상황에 대응하는 과정도 중요하게 생각하였습니다.

- API 404 오류 및 다시 시도 기능 검증
- API 403 오류 처리 모의 테스트
- 빈 데이터 처리 모의 테스트
- 테스트 종료 후 정상 코드 복구 및 실행 확인
- Console을 활용한 JavaScript 오류 확인
- 파일 위치 및 저장 여부 확인
- 다크 모드 링크 가독성 개선
- 모바일, 태블릿, 데스크톱 반응형 화면 검증

처음에는 HTML, CSS, JavaScript의 역할과 코드 구조가 낯설었지만, 기능을 하나씩 구현하고 실행 결과를 직접 확인하면서 웹페이지의 구성 원리를 조금씩 이해할 수 있었습니다.

특히 오류가 발생했을 때 원인을 찾아 수정하고 정상적으로 복구하는 과정에서 디버깅의 중요성을 경험하였습니다.

이번 프로젝트에서는 결과물뿐만 아니라 학습 과정과 테스트 결과를 체계적으로 기록하는 데에도 중점을 두었습니다.

앞으로 구현한 코드를 반복하여 복습하고, 각 기능의 동작 원리를 스스로 설명할 수 있도록 학습할 계획입니다.

현재 HTML, CSS, JavaScript 주요 기능 구현과 로컬 테스트를 진행하였으며, GitHub Pages 배포 및 최종 검증을 완료했습니다.
