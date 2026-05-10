let user = localStorage.getItem("user");
let unlocked = JSON.parse(localStorage.getItem("unlocked")) || [1];

const message = document.getElementById('systemMessage');

// авто-вход
if (user) {
    document.getElementById("loginScreen").style.display = "none";
    document.getElementById("mainScreen").style.display = "block";
    document.getElementById("userName").innerText = user;
    message.innerText = `С возвращением, ${user}`;
    loadCourses();
}

// вход
function login() {
    const name = document.getElementById("nameInput").value;

    if (!name) {
        message.innerText = "Имя не может быть пустым";
        return;
    }

    user = name;
    localStorage.setItem("user", name);

    document.getElementById("loginScreen").style.display = "none";
    document.getElementById("mainScreen").style.display = "block";
    document.getElementById("userName").innerText = name;

    message.innerText = `Добро пожаловать, ${name}`;
    loadCourses();
}

// загрузка курсов
function loadCourses() {
    fetch('data.json')
        .then(res => res.json())
        .then(data => {
            const container = document.getElementById('courses');
            container.innerHTML = "";

            data.forEach(course => {
                const div = document.createElement('div');
                div.className = 'card';

                const isLocked = !unlocked.includes(course.id);

                if (isLocked) div.classList.add('locked');

                div.innerHTML = `
                    <h3>${course.title}</h3>
                    <p>${course.description}</p>
                    <div class="status">
                        ${isLocked ? "🔒 Закрыто" : "🔓 Доступно"}
                    </div>
                `;

                div.onclick = () => openCourse(course, isLocked);

                container.appendChild(div);
            });
        });
}

// открыть курс
function openCourse(course, isLocked) {
    if (isLocked) {
        message.innerText = "Доступ запрещён. Завершите предыдущий модуль.";
        return;
    }

    document.getElementById("mainScreen").style.display = "none";
    document.getElementById("courseScreen").style.display = "block";

    document.getElementById("courseTitle").innerText = course.title;
    document.getElementById("courseContent").innerText = course.description;

    message.innerText = "Модуль открыт.";
}

// назад
function goBack() {
    document.getElementById("courseScreen").style.display = "none";
    document.getElementById("mainScreen").style.display = "block";
    message.innerText = "Возврат в архив.";
}

// РАЗБЛОКИРОВКА (простая)
document.addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
        if (!unlocked.includes(2)) {
            unlocked.push(2);
            localStorage.setItem("unlocked", JSON.stringify(unlocked));
            message.innerText = "Новый уровень доступа получен.";
            loadCourses();
        }
    }
});