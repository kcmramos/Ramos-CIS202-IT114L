document.addEventListener("DOMContentLoaded", function () {
    initWelcomeMessage();
    initThemeToggle();
    initShowHideToggles();
    initDynamicContent();
    initScrollSpy();
});

function initWelcomeMessage() {
    const welcomeBanner = document.getElementById("welcome-banner");
    const welcomeMessage = document.getElementById("welcome-message");
    const closeButton = document.getElementById("close-welcome");

    if (!welcomeBanner || !welcomeMessage || !closeButton) {
        return;
    }

    const currentHour = new Date().getHours();
    let greeting = "Welcome";

    if (currentHour < 12) {
        greeting = "Good morning";
    } else if (currentHour < 18) {
        greeting = "Good afternoon";
    } else {
        greeting = "Good evening";
    }

    welcomeMessage.textContent =
        greeting + " — welcome to Kian Carlo Ramos's portfolio.";

    closeButton.addEventListener("click", function () {
        welcomeBanner.classList.add("is-hidden");
    });
}

function initThemeToggle() {
    const themeButton = document.getElementById("theme-toggle");

    if (!themeButton) {
        return;
    }

    const themeLabel = document.getElementById("theme-label") || themeButton;

    let savedTheme = "dark";
    try {
        savedTheme = localStorage.getItem("portfolio-theme") || "dark";
    } catch (error) {
        savedTheme = "dark";
    }

    applyThemeState(savedTheme === "light", themeButton, themeLabel);

    themeButton.addEventListener("click", function () {
        const isLightMode = !document.body.classList.contains("light-theme");
        applyThemeState(isLightMode, themeButton, themeLabel);

        try {
            localStorage.setItem("portfolio-theme", isLightMode ? "light" : "dark");
        } catch (error) {
        }
    });
}

function applyThemeState(isLightMode, button, label) {
    if (isLightMode) {
        document.body.classList.add("light-theme");
        label.textContent = "Dark Mode";
        button.setAttribute("aria-pressed", "true");
    } else {
        document.body.classList.remove("light-theme");
        label.textContent = "Light Mode";
        button.setAttribute("aria-pressed", "false");
    }
}

function initShowHideToggles() {
    const toggleButtons = document.querySelectorAll(".toggle-btn");

    toggleButtons.forEach(function (button) {
        button.addEventListener("click", function () {
            const targetId = button.getAttribute("data-target");
            const targetElement = document.getElementById(targetId);

            if (!targetElement) {
                return;
            }

            const isNowHidden = targetElement.classList.toggle("is-hidden");
            const hideLabel = button.getAttribute("data-hide-label") || "Hide Details";
            const showLabel = button.getAttribute("data-show-label") || "Show Details";

            if (isNowHidden) {
                button.textContent = showLabel;
                button.setAttribute("aria-expanded", "false");
            } else {
                button.textContent = hideLabel;
                button.setAttribute("aria-expanded", "true");
            }
        });
    });
}

function initDynamicContent() {
    const dynamicText = document.getElementById("dynamic-text");
    const dynamicCounter = document.getElementById("dynamic-counter");
    const nextButton = document.getElementById("next-highlight-btn");
    const segments = document.querySelectorAll("#segment-bar .segment");

    if (!dynamicText || !dynamicCounter || !nextButton) {
        return;
    }

    const highlights = [
        "Currently building a gym progress tracker powered by statistical analysis tools.",
        "Developing turn-based games in Python and C#, including Kingdom 64 and Ming Ming and the Three Pages.",
        "Earned Coursera specializations in Google AI Essentials (2025) and C++ Data Structures & Algorithms (2026).",
        "Consistent Academic, Dean's List, and President's List awardee in BS Computer Science at MMCL."
    ];

    let currentIndex = 0;

    nextButton.addEventListener("click", function () {
        currentIndex = (currentIndex + 1) % highlights.length;

        dynamicText.classList.remove("animate-swap");
        void dynamicText.offsetWidth;
        dynamicText.textContent = highlights[currentIndex];
        dynamicText.classList.add("animate-swap");

        const displayNum = String(currentIndex + 1).padStart(2, "0");
        const totalNum = String(highlights.length).padStart(2, "0");
        dynamicCounter.textContent = displayNum + " / " + totalNum;

        segments.forEach(function (segment, index) {
            if (index === currentIndex) {
                segment.classList.add("active");
            } else {
                segment.classList.remove("active");
            }
        });
    });
}

function initScrollSpy() {
    const sections = document.querySelectorAll("main section[id]");
    const navLinks = document.querySelectorAll(".side-nav .nav-link");

    if (!sections.length || !navLinks.length) {
        return;
    }

    function updateActiveLink() {
        const scrollPosition = window.scrollY + 180;
        let currentSectionId = sections[0].getAttribute("id");

        sections.forEach(function (section) {
            if (scrollPosition >= section.offsetTop) {
                currentSectionId = section.getAttribute("id");
            }
        });

        navLinks.forEach(function (link) {
            const targetId = link.getAttribute("href").replace("#", "");
            if (targetId === currentSectionId) {
                link.classList.add("active");
            } else {
                link.classList.remove("active");
            }
        });
    }

    window.addEventListener("scroll", updateActiveLink, { passive: true });
    updateActiveLink();
}
