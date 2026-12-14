// 1. JavaScript 연결 테스트
console.log("JavaScript 연결 성공!");
// 웹페이지 중앙 상태 관리
const STATE = {
    theme: "light",
    api: "idle",
    form: "idle"
};
// 2. 햄버거 메뉴 열기 및 닫기
const menuToggle = document.querySelector("#menu-toggle");
const navMenu = document.querySelector("#nav-menu");

menuToggle.addEventListener("click", () => {
    const isOpen = navMenu.classList.toggle("active");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
    menuToggle.setAttribute("aria-label", isOpen ? "메뉴 닫기" : "메뉴 열기");
});
// 3. 부드러운 스크롤
const scrollLinks = document.querySelectorAll('a[href^="#"]');

scrollLinks.forEach((link) => {
    link.addEventListener("click", (event) => {
        event.preventDefault();

        const target = document.querySelector(link.getAttribute("href"));

        if (target) {
            target.scrollIntoView({ behavior: "smooth" });
        }
    });
});

// 4. 맨 위로 이동하는 버튼
const scrollTopButton = document.querySelector("#scroll-top");

window.addEventListener("scroll", () => {
    if (window.scrollY >= 300) {
        scrollTopButton.classList.add("active");
    } else {
        scrollTopButton.classList.remove("active");
    }
});

scrollTopButton.addEventListener("click", () => {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
});
// 5. 스크롤에 따른 헤더 배경색 변경
const header = document.querySelector("header");

window.addEventListener("scroll", () => {
    if (window.scrollY >= 60) {
        header.classList.add("scrolled");
    } else {
        header.classList.remove("scrolled");
    }
});
// 6. 다크 모드 전환 및 상태 저장
const themeToggle = document.querySelector("#theme-toggle");
const savedTheme = localStorage.getItem("theme");

const applyTheme = (theme) => {
        STATE.theme = theme;
    document.documentElement.setAttribute("data-theme", theme);
    document.documentElement.classList.toggle("dark", theme === "dark");
    themeToggle.textContent = theme === "dark" ? "☀️" : "🌙";
    localStorage.setItem("theme", theme);
};

applyTheme(savedTheme || "light");

themeToggle.addEventListener("click", () => {
    const currentTheme = STATE.theme;

    const nextTheme = currentTheme === "dark" ? "light" : "dark";
applyTheme(nextTheme);
});

// 7. 스크롤 등장 애니메이션
const sections = document.querySelectorAll("main section");

const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
        }
    });
}, {
    threshold: 0.2
});

sections.forEach((section) => {
    section.classList.add("reveal");
    observer.observe(section);
});

// 8. 연락처 입력 및 유효성 검사
const contactForm = document.querySelector("#contact-form");
const formStatus = document.querySelector("#form-status");

const fields = [
    document.querySelector("#name"),
    document.querySelector("#email"),
    document.querySelector("#message")
];

// 입력값 검사 함수
const validateField = (field) => {
    const value = field.value.trim();
    const error = document.querySelector(`#${field.id}-error`);
    let message = "";

    if (value === "") {
        message = "필수 입력 항목입니다.";
    } else if (
        field.id === "email" &&
        !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)
    ) {
        message = "올바른 이메일 형식을 입력해 주세요.";
    }

    error.textContent = message;
    field.classList.toggle("invalid", message !== "");
    field.setAttribute("aria-invalid", String(message !== ""));

    return message === "";
};

// 입력할 때 실시간 검사
fields.forEach((field) => {
    field.addEventListener("input", () => {
        STATE.form = "editing";
        validateField(field);
        formStatus.textContent = "";
    });
});

// 보내기 버튼 클릭 시 전체 검사
contactForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const results = fields.map(validateField)
    const isValid = results.every((result) => result);

    STATE.form = isValid ? "success" : "error";

    if (STATE.form === "success") {
        formStatus.textContent = "입력 확인 완료! (전송 시뮬레이션)";
        contactForm.reset();
    } else {
        formStatus.textContent = "";
    }
});

// 9. GitHub API 프로젝트 불러오기
const projectList = document.querySelector("#project-list");

const loadProjects = async () => {
    STATE.api = "loading";
    projectList.textContent = "프로젝트를 불러오는 중입니다...";

    try {
        const response = await fetch(
            "https://api.github.com/users/dana735/repos"
        );

       if (response.status === 403) {
            throw new Error("HTTP 403: 접근 제한 또는 API 요청 한도 초과");
        }

        if (!response.ok) {
            throw new Error(`HTTP ${response.status}`);
        }

        const repos = await response.json();

        // 공개 저장소 선별
const filteredRepos = repos.filter((repo) => repo.private === false);

// 프로젝트가 없는 경우
if (filteredRepos.length === 0) {
    STATE.api = "empty";
    projectList.textContent = "표시할 프로젝트가 없습니다.";
    return;
}

// 프로젝트 카드 자동 생성
const cards = filteredRepos.map((repo) => {

            const { name, description, language, html_url } = repo;

            const card = document.createElement("article");
            card.classList.add("project-card");

            card.innerHTML = `
        <h3></h3>
        <p></p>
        <p class="project-language"></p>
        <a target="_blank" rel="noopener noreferrer">
            GitHub에서 보기
        </a>
    `;

            card.querySelector("h3").textContent = name;
            card.querySelector("p").textContent =
                description || "프로젝트 설명이 없습니다.";
            card.querySelector(".project-language").textContent =
                language || "언어 정보 없음";
            card.querySelector("a").href = html_url;

            return card;
        });

        projectList.replaceChildren(...cards);
        STATE.api = "success";

    } catch (error) {
        STATE.api = "error";

        console.error("프로젝트 불러오기 실패:", error);
        projectList.innerHTML = `
    <p>프로젝트를 불러올 수 없습니다.</p>
    <button id="retry-button" type="button">
        다시 시도
    </button>
`;

        const retryButton = document.querySelector("#retry-button");

        retryButton.addEventListener("click", () => {
            console.log("API 다시 시도 실행");
            loadProjects();
        });
    }
};

loadProjects();

