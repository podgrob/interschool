document.addEventListener("DOMContentLoaded", () => {
    const App = window.InterSchoolApp;
    const currentUser = App.getCurrentUser();

    if (currentUser) {
        window.location.href = "dashboard.html";
        return;
    }

    const status = document.getElementById("authStatus");
    const tabs = Array.from(document.querySelectorAll("[data-auth-tab]"));
    const panels = Array.from(document.querySelectorAll("[data-auth-panel]"));
    const loginForm = document.getElementById("loginForm");
    const registerForm = document.getElementById("registerForm");
    const demoStudentButton = document.getElementById("demoStudentButton");
    const demoTeacherButton = document.getElementById("demoTeacherButton");

    tabs.forEach((tab) => {
        tab.addEventListener("click", () => {
            const name = tab.dataset.authTab;

            tabs.forEach((item) => item.classList.toggle("is-active", item === tab));
            panels.forEach((panel) => {
                panel.classList.toggle("is-active", panel.dataset.authPanel === name);
            });

            setStatus(
                name === "login"
                    ? "Введите email и пароль или используйте демо-вход, чтобы сразу попасть в систему."
                    : "После регистрации откроется ваш кабинет с ролью преподавателя или студента."
            );
        });
    });

    loginForm.addEventListener("submit", (event) => {
        event.preventDefault();

        const result = App.loginUser({
            email: document.getElementById("loginEmail").value,
            password: document.getElementById("loginPassword").value
        });

        if (!result.ok) {
            setStatus(result.message, true);
            return;
        }

        window.location.href = "dashboard.html";
    });

    registerForm.addEventListener("submit", (event) => {
        event.preventDefault();

        const result = App.registerUser({
            name: document.getElementById("registerName").value,
            role: document.getElementById("registerRole").value,
            email: document.getElementById("registerEmail").value,
            password: document.getElementById("registerPassword").value
        });

        if (!result.ok) {
            setStatus(result.message, true);
            return;
        }

        window.location.href = "dashboard.html";
    });

    demoStudentButton.addEventListener("click", () => {
        const result = App.loginAsDemo("student");

        if (!result.ok) {
            setStatus(result.message, true);
            return;
        }

        window.location.href = "dashboard.html";
    });

    demoTeacherButton.addEventListener("click", () => {
        const result = App.loginAsDemo("teacher");

        if (!result.ok) {
            setStatus(result.message, true);
            return;
        }

        window.location.href = "dashboard.html";
    });

    function setStatus(text, isError) {
        status.textContent = text;
        status.classList.toggle("status-line--error", Boolean(isError));
    }
});
