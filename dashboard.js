const App = window.InterSchoolApp;

const state = {
    db: null,
    user: null,
    activeTab: "overview",
    courseFilter: "all",
    builderModuleIndex: 0,
    preferredCampaignCourseId: "",
    lastRafflePrize: null
};

const elements = {};

document.addEventListener("DOMContentLoaded", init);

function init() {
    syncState();

    if (!state.user) {
        window.location.href = "index.html";
        return;
    }

    cacheElements();
    bindEvents();
    renderAll();
}

function syncState() {
    state.db = App.getDatabase();
    state.user = App.getCurrentUser();
}

function cacheElements() {
    elements.welcomeCopy = document.getElementById("welcomeCopy");
    elements.profileRole = document.getElementById("profileRole");
    elements.profileName = document.getElementById("profileName");
    elements.headerActionRow = document.getElementById("headerActionRow");
    elements.roleSpotlight = document.getElementById("roleSpotlight");
    elements.schoolSnapshot = document.getElementById("schoolSnapshot");
    elements.nextActions = document.getElementById("nextActions");
    elements.overviewMetrics = document.getElementById("overviewMetrics");
    elements.activityFeed = document.getElementById("activityFeed");
    elements.eventGrid = document.getElementById("eventGrid");
    elements.courseToolbar = document.getElementById("courseToolbar");
    elements.courseGrid = document.getElementById("courseGrid");
    elements.courseRail = document.getElementById("courseRail");
    elements.statsCards = document.getElementById("statsCards");
    elements.salesBars = document.getElementById("salesBars");
    elements.moduleHeatmap = document.getElementById("moduleHeatmap");
    elements.comparisonGrid = document.getElementById("comparisonGrid");
    elements.communityComposer = document.getElementById("communityComposer");
    elements.postFeed = document.getElementById("postFeed");
    elements.pollGrid = document.getElementById("pollGrid");
    elements.leaderboardGrid = document.getElementById("leaderboardGrid");
    elements.promoActionRow = document.getElementById("promoActionRow");
    elements.campaignGrid = document.getElementById("campaignGrid");
    elements.couponWallet = document.getElementById("couponWallet");
    elements.raffleZone = document.getElementById("raffleZone");
    elements.rewardHistory = document.getElementById("rewardHistory");
    elements.workspaceSummary = document.getElementById("workspaceSummary");
    elements.workspaceGrid = document.getElementById("workspaceGrid");
    elements.supportGrid = document.getElementById("supportGrid");
    elements.tabs = Array.from(document.querySelectorAll(".dash-tab"));
    elements.panels = Array.from(document.querySelectorAll(".tab-panel"));
    elements.logoutButton = document.getElementById("logoutButton");
    elements.modal = document.getElementById("appModal");
    elements.modalContent = document.getElementById("modalContent");
}

function bindEvents() {
    elements.tabs.forEach((tab) => {
        tab.addEventListener("click", () => setActiveTab(tab.dataset.tab));
    });

    elements.logoutButton.addEventListener("click", () => {
        App.logout();
        window.location.href = "index.html";
    });

    document.addEventListener("click", handleClick);
    elements.modal.addEventListener("submit", handleModalSubmit);

    document.addEventListener("keydown", (event) => {
        if (event.key === "Escape") {
            closeModal();
        }
    });
}

function handleClick(event) {
    const actionTarget = event.target.closest("[data-action]");

    if (!actionTarget) {
        return;
    }

    const action = actionTarget.dataset.action;

    switch (action) {
        case "close-modal":
            closeModal();
            break;
        case "open-profile":
            openProfileModal();
            break;
        case "open-post-modal":
            openPostModal();
            break;
        case "open-course-modal":
            openCourseModal(actionTarget.dataset.courseId);
            break;
        case "set-course-filter":
            state.courseFilter = actionTarget.dataset.filter || "all";
            renderCourses();
            break;
        case "toggle-lesson":
            toggleLesson(actionTarget.dataset.courseId, actionTarget.dataset.lessonId);
            break;
        case "like-post":
            toggleLike(actionTarget.dataset.postId);
            break;
        case "vote-poll":
            votePoll(actionTarget.dataset.pollId, actionTarget.dataset.optionId);
            break;
        case "open-wallet-modal":
            openWalletModal();
            break;
        case "open-create-course":
            openCreateCourseModal();
            break;
        case "open-create-campaign":
            openCreateCampaignModal(actionTarget.dataset.courseId || "");
            break;
        case "open-raffle-modal":
            openRaffleModal();
            break;
        case "claim-raffle":
            claimRaffle();
            break;
        case "add-builder-module":
            appendBuilderModule();
            break;
        case "remove-builder-module":
            removeBuilderModule(actionTarget);
            break;
        case "set-topup-value":
            setTopUpValue(actionTarget.dataset.amount);
            break;
        default:
            break;
    }
}

function handleModalSubmit(event) {
    const form = event.target.closest("form[data-form]");

    if (!form) {
        return;
    }

    event.preventDefault();

    switch (form.dataset.form) {
        case "purchase-course":
            submitPurchaseForm(form);
            break;
        case "topup-wallet":
            submitTopUpForm(form);
            break;
        case "create-post":
            submitPostForm(form);
            break;
        case "create-course":
            submitCourseForm(form);
            break;
        case "create-campaign":
            submitCampaignForm(form);
            break;
        default:
            break;
    }
}

function setActiveTab(tabName) {
    state.activeTab = tabName;

    elements.tabs.forEach((tab) => {
        tab.classList.toggle("is-active", tab.dataset.tab === tabName);
    });

    elements.panels.forEach((panel) => {
        panel.classList.toggle("is-active", panel.dataset.panel === tabName);
    });
}

function refreshApp() {
    syncState();

    if (!state.user) {
        window.location.href = "index.html";
        return;
    }

    renderAll();
}

function renderAll() {
    renderHeader();
    renderSpotlights();
    renderOverview();
    renderCourses();
    renderStats();
    renderCommunity();
    renderPromos();
    renderWorkspace();
    setActiveTab(state.activeTab);
}

function renderHeader() {
    elements.welcomeCopy.textContent = state.user.role === "teacher"
        ? `Вы вошли как преподаватель. Здесь можно запускать оплачиваемые курсы, настраивать акции, публиковать посты и смотреть полную статистику школы.`
        : `Вы вошли как студент. Покупайте курсы, идите по модулям, отмечайте уроки, участвуйте в розыгрышах и следите за своим ростом в общем рейтинге.`;

    elements.profileRole.textContent = App.getRoleLabel(state.user.role);
    elements.profileName.textContent = state.user.name;

    const actions = state.user.role === "teacher"
        ? [
            { label: "Новый курс", action: "open-create-course" },
            { label: "Новая акция", action: "open-create-campaign" },
            { label: "Пост", action: "open-post-modal" }
        ]
        : [
            { label: "Пополнить счет", action: "open-wallet-modal" },
            { label: "Колесо призов", action: "open-raffle-modal" },
            { label: "Пост", action: "open-post-modal" }
        ];

    elements.headerActionRow.innerHTML = actions.map((item) => `
        <button class="ghost-button" type="button" data-action="${item.action}">${escapeHtml(item.label)}</button>
    `).join("");
}

function renderSpotlights() {
    renderRoleSpotlight();
    renderSchoolSnapshot();
    renderNextActions();
}

function renderRoleSpotlight() {
    const schoolStats = App.getSchoolStats(state.db);

    if (state.user.role === "teacher") {
        const ownCourses = getOwnCourses();
        const ownRevenue = ownCourses.reduce((sum, course) => sum + App.getCourseRevenue(state.db, course.id), 0);
        const activePromos = getTeacherCampaigns().length;

        elements.roleSpotlight.innerHTML = `
            <p class="eyebrow">Преподавательская панель</p>
            <h2>${escapeHtml(state.user.name)}, сегодня можно усилить продажи и вовлечение</h2>
            <p>
                У вас под управлением ${ownCourses.length} курса. Через эту панель можно запускать новые платные программы,
                раскладывать занятия по модулям, смотреть выручку и быстро публиковать активности для студентов.
            </p>
            <div class="badge-row">
                <span class="badge badge--mint">Выручка: ${escapeHtml(App.formatMoney(ownRevenue))}</span>
                <span class="badge badge--accent">Активных акций: ${activePromos}</span>
                <span class="badge">Студентов в школе: ${schoolStats.studentCount}</span>
            </div>
            <div class="dialog-actions">
                <button class="primary-button" type="button" data-action="open-create-course">Опубликовать курс</button>
                <button class="secondary-button" type="button" data-action="open-create-campaign">Запустить промокод</button>
            </div>
        `;
        return;
    }

    const purchasedCourses = getPurchasedCourses();
    const completedLessons = purchasedCourses.reduce((sum, course) => sum + App.getStudentProgress(state.user, course).completedCount, 0);
    const nextLesson = getNextLesson();

    elements.roleSpotlight.innerHTML = `
        <p class="eyebrow">Студенческий маршрут</p>
        <h2>${escapeHtml(state.user.name)}, у вас уже есть что открывать и с чем играться</h2>
        <p>
            В кабинете можно покупать курсы, идти по модулям, отмечать уроки, собирать XP, крутить колесо призов
            и следить за тем, как ваш темп выглядит на фоне всей школы.
        </p>
        <div class="badge-row">
            <span class="badge badge--mint">Куплено курсов: ${purchasedCourses.length}</span>
            <span class="badge badge--accent">Завершено уроков: ${completedLessons}</span>
            <span class="badge">Следующий шаг: ${escapeHtml(nextLesson ? nextLesson.lesson.title : "выбрать новый курс")}</span>
        </div>
        <div class="dialog-actions">
            <button class="primary-button" type="button" data-action="open-raffle-modal">Открыть розыгрыш</button>
            <button class="secondary-button" type="button" data-action="open-profile">Открыть профиль</button>
        </div>
    `;
}

function renderSchoolSnapshot() {
    const stats = App.getSchoolStats(state.db);
    const items = [
        { label: "Сезон", value: state.db.school.season },
        { label: "Выручка", value: App.formatMoney(stats.totalRevenue) },
        { label: "Средний прогресс", value: `${stats.averageCompletion}%` }
    ];

    elements.schoolSnapshot.innerHTML = `
        <p class="mini-label">Снимок платформы</p>
        <h2>${escapeHtml(state.db.school.name)}</h2>
        <p>${escapeHtml(state.db.school.tagline)}</p>
        <div class="stack-list">
            ${items.map((item) => `
                <article class="stack-card">
                    <span>${escapeHtml(item.label)}</span>
                    <strong>${escapeHtml(item.value)}</strong>
                </article>
            `).join("")}
        </div>
    `;
}

function renderNextActions() {
    const items = state.user.role === "teacher"
        ? [
            {
                title: "Добавить новый платный курс",
                text: "Соберите модули, задайте цену и опубликуйте трек прямо из кабинета.",
                action: "open-create-course",
                label: "Собрать курс"
            },
            {
                title: "Подтолкнуть продажи акцией",
                text: "Запустите промокод для одного курса или всей линейки.",
                action: "open-create-campaign",
                label: "Сделать акцию"
            },
            {
                title: "Разогреть сообщество",
                text: "Опубликуйте пост, вопрос или анонс, чтобы студенты чаще взаимодействовали с платформой.",
                action: "open-post-modal",
                label: "Написать пост"
            }
        ]
        : [
            {
                title: "Докупить еще один курс",
                text: "В каталоге уже есть оплачиваемые программы с модулями, бонусами и активными скидками.",
                action: "open-course-modal",
                label: "Открыть каталог",
                courseId: getFirstAvailableCourseId()
            },
            {
                title: "Крутить колесо призов",
                text: "Розыгрыш добавляет приятные причины заглядывать в школу чаще.",
                action: "open-raffle-modal",
                label: "Открыть колесо"
            },
            {
                title: "Поделиться прогрессом",
                text: "Напишите пост в ленту, задайте вопрос или предложите новую игровую активность.",
                action: "open-post-modal",
                label: "Создать пост"
            }
        ];

    elements.nextActions.innerHTML = `
        <p class="mini-label">Быстрые шаги</p>
        <h2>Что сделать сейчас</h2>
        <div class="stack-list">
            ${items.map((item) => `
                <article class="stack-card">
                    <strong>${escapeHtml(item.title)}</strong>
                    <p>${escapeHtml(item.text)}</p>
                    <div class="stack-card__actions">
                        <button
                            class="mini-action"
                            type="button"
                            data-action="${item.action}"
                            ${item.courseId ? `data-course-id="${item.courseId}"` : ""}
                        >
                            ${escapeHtml(item.label)}
                        </button>
                    </div>
                </article>
            `).join("")}
        </div>
    `;
}

function renderOverview() {
    const schoolStats = App.getSchoolStats(state.db);
    const purchasedCourses = getPurchasedCourses();
    const userAverageProgress = purchasedCourses.length
        ? Math.round(purchasedCourses.reduce((sum, course) => sum + App.getStudentProgress(state.user, course).percent, 0) / purchasedCourses.length)
        : 0;

    const cards = state.user.role === "teacher"
        ? [
            { label: "Выручка школы", value: App.formatMoney(schoolStats.totalRevenue), text: "Сумма всех покупок по оплачиваемым курсам" },
            { label: "Курсов опубликовано", value: `${schoolStats.courseCount}`, text: "Все активные треки Inter School" },
            { label: "Уроков в системе", value: `${schoolStats.totalLessons}`, text: "Разложены по модулям и доступны в карточках" },
            { label: "Средний прогресс", value: `${schoolStats.averageCompletion}%`, text: "Средняя скорость прохождения среди студентов" }
        ]
        : [
            { label: "Учебный счет", value: App.formatMoney(state.user.wallet), text: "Можно тратить на новые платные курсы" },
            { label: "Ваш XP", value: `${state.user.xp}`, text: "Растет после уроков и интерактивов" },
            { label: "Куплено курсов", value: `${purchasedCourses.length}`, text: "Все ваши оплачиваемые программы" },
            { label: "Средний прогресс", value: `${userAverageProgress}%`, text: "По уже купленным курсам" }
        ];

    elements.overviewMetrics.innerHTML = cards.map((card) => `
        <article class="metric-card">
            <span>${escapeHtml(card.label)}</span>
            <strong>${escapeHtml(card.value)}</strong>
            <p>${escapeHtml(card.text)}</p>
        </article>
    `).join("");

    elements.activityFeed.innerHTML = state.db.activity.slice(0, 7).map((item) => `
        <article class="activity-card">
            <strong>${escapeHtml(item.tag)}</strong>
            <p>${escapeHtml(item.text)}</p>
            <small>${escapeHtml(App.formatDateTime(item.createdAt))}</small>
        </article>
    `).join("");

    elements.eventGrid.innerHTML = state.db.events.map((eventItem) => `
        <article class="event-card">
            <span>${escapeHtml(eventItem.timeLabel)}</span>
            <strong>${escapeHtml(eventItem.title)}</strong>
            <p>${escapeHtml(eventItem.note)}</p>
        </article>
    `).join("");
}

function renderCourses() {
    const filters = state.user.role === "teacher"
        ? [
            { id: "all", label: "Все" },
            { id: "mine", label: "Мои курсы" },
            { id: "fresh", label: "Новые" }
        ]
        : [
            { id: "all", label: "Все" },
            { id: "mine", label: "Купленные" },
            { id: "discount", label: "Со скидкой" }
        ];

    elements.courseToolbar.innerHTML = filters.map((filter) => `
        <button
            class="filter-pill ${state.courseFilter === filter.id ? "is-active" : ""}"
            type="button"
            data-action="set-course-filter"
            data-filter="${filter.id}"
        >
            ${escapeHtml(filter.label)}
        </button>
    `).join("");

    const filteredCourses = getFilteredCourses();

    elements.courseGrid.innerHTML = filteredCourses.length
        ? filteredCourses.map((course) => renderCourseCard(course)).join("")
        : `
            <article class="empty-card">
                <div>
                    <strong>Под этот фильтр пока ничего нет</strong>
                    <p>Попробуйте переключить вкладку или добавить новый курс.</p>
                </div>
            </article>
        `;

    renderCourseRail();
}

function renderCourseCard(course) {
    const teacherName = App.resolveTeacherName(state.db, course.teacherId);
    const lessons = App.flattenLessons(course);
    const enrollments = App.getEnrollmentCount(state.db, course.id);
    const progress = state.user.role === "student" ? App.getStudentProgress(state.user, course) : null;
    const bestCampaign = getBestCampaignForCourse(course.id);
    const isOwned = state.user.role === "student" && App.isStudentEnrolled(state.user, course.id);
    const isManaged = state.user.role === "teacher" && App.isTeacherOwner(state.user, course);

    return `
        <article class="course-card" data-action="open-course-modal" data-course-id="${course.id}">
            <div class="course-card__top">
                <div class="badge-row">
                    <span class="badge badge--mint">${escapeHtml(course.category)}</span>
                    <span class="badge">${escapeHtml(course.level)}</span>
                </div>
                ${bestCampaign ? `<span class="badge badge--accent">${bestCampaign.discountPercent}% скидка</span>` : ""}
            </div>

            <div>
                <h3>${escapeHtml(course.title)}</h3>
                <p>${escapeHtml(course.summary)}</p>
            </div>

            <div class="tag-list">
                ${course.tags.slice(0, 3).map((tag) => `<span class="course-tag">${escapeHtml(tag)}</span>`).join("")}
            </div>

            <div class="course-progress">
                <div class="course-progress__bar">
                    <span style="width:${state.user.role === "student" ? progress.percent : getAverageCourseProgress(course)}%"></span>
                </div>
                <div class="course-progress__meta">
                    <small>${escapeHtml(teacherName)}</small>
                    <small>${course.modules.length} модулей · ${lessons.length} уроков</small>
                </div>
            </div>

            <div class="course-card__footer">
                <div>
                    <strong class="course-price">${escapeHtml(App.formatMoney(course.price))}</strong>
                    <small>
                        ${state.user.role === "teacher"
                            ? `${enrollments} покупок · ${App.formatMoney(App.getCourseRevenue(state.db, course.id))}`
                            : isOwned
                                ? `Ваш прогресс: ${progress.percent}%`
                                : `${enrollments} студентов уже внутри`}
                    </small>
                </div>
                <button class="course-footer-button" type="button">
                    ${state.user.role === "teacher"
                        ? (isManaged ? "Управлять" : "Открыть")
                        : (isOwned ? "Продолжить" : "Купить")}
                </button>
            </div>
        </article>
    `;
}

function renderCourseRail() {
    if (state.user.role === "teacher") {
        const ownCourses = getOwnCourses();
        const bestSeller = ownCourses.slice().sort((left, right) =>
            App.getCourseRevenue(state.db, right.id) - App.getCourseRevenue(state.db, left.id)
        )[0];
        const noPromoCourse = ownCourses.find((course) => !getTeacherCampaigns().some((campaign) => campaign.targetCourseIds.includes(course.id)));

        const cards = [
            bestSeller
                ? {
                    title: "Лидер продаж",
                    text: `${bestSeller.title} принес ${App.formatMoney(App.getCourseRevenue(state.db, bestSeller.id))}.`,
                    action: "open-course-modal",
                    courseId: bestSeller.id,
                    label: "Открыть курс"
                }
                : null,
            noPromoCourse
                ? {
                    title: "Курс без акции",
                    text: `${noPromoCourse.title} можно усилить промокодом, чтобы дать новый повод купить.`,
                    action: "open-create-campaign",
                    courseId: noPromoCourse.id,
                    label: "Сделать скидку"
                }
                : {
                    title: "Все курсы подогреты",
                    text: "Сейчас у каждого вашего курса уже есть поддержка или внимание аудитории.",
                    action: "open-create-course",
                    label: "Добавить новый курс"
                }
        ].filter(Boolean);

        elements.courseRail.innerHTML = cards.map(renderRailCard).join("");
        return;
    }

    const purchasedCourses = getPurchasedCourses();
    const cards = purchasedCourses.length
        ? purchasedCourses.map((course) => {
            const nextLesson = getNextLessonForCourse(course);
            const progress = App.getStudentProgress(state.user, course);
            return {
                title: course.title,
                text: nextLesson
                    ? `Следующий урок: ${nextLesson.lesson.title}. Сейчас пройдено ${progress.percent}% курса.`
                    : `Курс уже полностью закрыт. Можно переходить к новому платному треку.`,
                action: "open-course-modal",
                courseId: course.id,
                label: "Открыть курс"
            };
        })
        : [
            {
                title: "У вас пока нет покупок",
                text: "Выберите курс в каталоге: внутри уже есть модули, уроки, скидки и бонусы за завершение.",
                action: "open-course-modal",
                courseId: getFirstAvailableCourseId(),
                label: "Посмотреть курс"
            }
        ];

    elements.courseRail.innerHTML = cards.slice(0, 3).map(renderRailCard).join("");
}

function renderRailCard(item) {
    return `
        <article class="stack-card">
            <strong>${escapeHtml(item.title)}</strong>
            <p>${escapeHtml(item.text)}</p>
            <div class="stack-card__actions">
                <button
                    class="mini-action"
                    type="button"
                    data-action="${item.action}"
                    ${item.courseId ? `data-course-id="${item.courseId}"` : ""}
                >
                    ${escapeHtml(item.label)}
                </button>
            </div>
        </article>
    `;
}

function renderStats() {
    const schoolStats = App.getSchoolStats(state.db);
    const ownRevenue = getOwnCourses().reduce((sum, course) => sum + App.getCourseRevenue(state.db, course.id), 0);
    const purchasedCourses = getPurchasedCourses();
    const completedLessons = purchasedCourses.reduce((sum, course) => sum + App.getStudentProgress(state.user, course).completedCount, 0);

    const cards = state.user.role === "teacher"
        ? [
            { label: "Общая выручка", value: App.formatMoney(schoolStats.totalRevenue), text: "По всем платным курсам платформы" },
            { label: "Ваша выручка", value: App.formatMoney(ownRevenue), text: "Только по курсам под вашим управлением" },
            { label: "Продаж в школе", value: `${schoolStats.totalEnrollments}`, text: "Столько покупок совершили студенты" },
            { label: "Средний прогресс", value: `${schoolStats.averageCompletion}%`, text: "Насколько уверенно идет поток" }
        ]
        : [
            { label: "Средний прогресс школы", value: `${schoolStats.averageCompletion}%`, text: "Видно, где вы относительно общего темпа" },
            { label: "Ваши закрытые уроки", value: `${completedLessons}`, text: "Все завершенные занятия по купленным курсам" },
            { label: "Студентов в школе", value: `${schoolStats.studentCount}`, text: "Общий размер сообщества Inter School" },
            { label: "Общая выручка", value: App.formatMoney(schoolStats.totalRevenue), text: "Как растет платная линейка школы" }
        ];

    elements.statsCards.innerHTML = cards.map((card) => `
        <article class="metric-card">
            <span>${escapeHtml(card.label)}</span>
            <strong>${escapeHtml(card.value)}</strong>
            <p>${escapeHtml(card.text)}</p>
        </article>
    `).join("");

    const averages = state.db.courses.map((course) => ({
        course,
        avgProgress: getAverageCourseProgress(course),
        revenue: App.getCourseRevenue(state.db, course.id),
        enrollments: App.getEnrollmentCount(state.db, course.id)
    }));
    const maxProgress = Math.max(...averages.map((item) => item.avgProgress), 1);

    elements.salesBars.innerHTML = averages.map((item) => `
        <div class="bar-row">
            <div class="bar-row__label">
                <span>${escapeHtml(item.course.category)}</span>
                <strong>${escapeHtml(item.course.title)}</strong>
            </div>
            <div class="bar-track">
                <span class="bar-fill" style="width:${Math.max(12, Math.round((item.avgProgress / maxProgress) * 100))}%"></span>
            </div>
            <div class="bar-value">${item.avgProgress}%</div>
        </div>
    `).join("");

    renderModuleHeatmap();
    renderInsights();
}

function renderModuleHeatmap() {
    const modules = state.user.role === "teacher"
        ? state.db.courses.flatMap((course) => course.modules.map((module) => ({
            courseTitle: course.title,
            title: module.title,
            percent: getAverageModuleProgress(course, module)
        })))
        : getPurchasedCourses().flatMap((course) => course.modules.map((module) => ({
            courseTitle: course.title,
            title: module.title,
            percent: getStudentModuleProgress(course, module)
        })));

    const visibleModules = modules.slice(0, 8);

    elements.moduleHeatmap.innerHTML = visibleModules.length
        ? visibleModules.map((item) => `
            <article class="heat-card">
                <span>${escapeHtml(item.courseTitle)}</span>
                <strong>${escapeHtml(item.title)}</strong>
                <div class="heat-card__meter">
                    <span>${item.percent}% вовлечения</span>
                    <div class="bar-track">
                        <span class="bar-fill" style="width:${item.percent}%"></span>
                    </div>
                </div>
            </article>
        `).join("")
        : `
            <article class="empty-card">
                <div>
                    <strong>Модулей для анализа пока нет</strong>
                    <p>Купите курс или опубликуйте новый, чтобы увидеть этот разрез.</p>
                </div>
            </article>
        `;
}

function renderInsights() {
    const bestRevenueCourse = state.db.courses.slice().sort((left, right) =>
        App.getCourseRevenue(state.db, right.id) - App.getCourseRevenue(state.db, left.id)
    )[0];
    const bestProgressCourse = state.db.courses.slice().sort((left, right) =>
        getAverageCourseProgress(right) - getAverageCourseProgress(left)
    )[0];
    const lowProgressCourse = state.db.courses.slice().sort((left, right) =>
        getAverageCourseProgress(left) - getAverageCourseProgress(right)
    )[0];

    const cards = [
        {
            title: "Самый денежный трек",
            text: bestRevenueCourse
                ? `${bestRevenueCourse.title} сейчас лидирует по выручке и притягивает больше всего внимания в каталоге.`
                : "Пока нет данных по продажам."
        },
        {
            title: "Сильнейший темп",
            text: bestProgressCourse
                ? `${bestProgressCourse.title} показывает лучший средний прогресс и понятную модульную динамику.`
                : "Пока нет курса с устойчивой динамикой."
        },
        {
            title: "Зона роста",
            text: lowProgressCourse
                ? `${lowProgressCourse.title} стоит усилить дополнительным разбором, акцией или более цепляющим первым модулем.`
                : "Зон роста пока не видно."
        },
        {
            title: state.user.role === "teacher" ? "Что делать дальше" : "Что это значит для вас",
            text: state.user.role === "teacher"
                ? "Вам выгодно поддерживать курсы не только ценой, но и активностями: постами, розыгрышами, событиями и новой упаковкой карточек."
                : "Если ваш прогресс ниже школьного среднего, лучше взять короткий спринт: один модуль, несколько уроков подряд и бонусное событие."
        }
    ];

    elements.comparisonGrid.innerHTML = cards.map((card) => `
        <article class="insight-card">
            <strong>${escapeHtml(card.title)}</strong>
            <p>${escapeHtml(card.text)}</p>
        </article>
    `).join("");
}

function renderCommunity() {
    elements.communityComposer.innerHTML = `
        <button class="ghost-button" type="button" data-action="open-post-modal">Написать пост</button>
        <button class="ghost-button" type="button" data-action="open-profile">Профиль</button>
    `;

    elements.postFeed.innerHTML = state.db.posts.map((post) => renderPostCard(post)).join("");
    renderPolls();
    renderLeaderboard();
}

function renderPostCard(post) {
    const author = App.resolveUser(state.db, post.userId);
    const liked = post.likes.includes(state.user.id);
    const typeLabel = post.type === "announcement"
        ? "Анонс"
        : post.type === "idea"
            ? "Идея"
            : post.type === "question"
                ? "Вопрос"
                : "Прогресс";

    return `
        <article class="post-card">
            <div class="post-card__meta">
                <div>
                    <span class="post-type">${escapeHtml(typeLabel)}</span>
                    <strong>${escapeHtml(author ? author.name : "Пользователь")}</strong>
                </div>
                <small>${escapeHtml(App.formatDateTime(post.createdAt))}</small>
            </div>
            <h3>${escapeHtml(post.title)}</h3>
            <p>${escapeHtml(post.text)}</p>
            <button
                class="post-like ${liked ? "is-active" : ""}"
                type="button"
                data-action="like-post"
                data-post-id="${post.id}"
            >
                ${liked ? "Поддержано" : "Поддержать"} · ${post.likes.length}
            </button>
        </article>
    `;
}

function renderPolls() {
    elements.pollGrid.innerHTML = state.db.polls.map((poll) => {
        const totalVotes = poll.options.reduce((sum, option) => sum + option.votes.length, 0);

        return `
            <article class="poll-card">
                <span>${totalVotes} голосов</span>
                <strong>${escapeHtml(poll.question)}</strong>
                <div class="poll-options">
                    ${poll.options.map((option) => {
                        const voted = option.votes.includes(state.user.id);
                        const width = totalVotes ? Math.round((option.votes.length / totalVotes) * 100) : 0;

                        return `
                            <button
                                class="poll-option ${voted ? "is-voted" : ""}"
                                type="button"
                                data-action="vote-poll"
                                data-poll-id="${poll.id}"
                                data-option-id="${option.id}"
                            >
                                <div class="poll-option__copy">
                                    <strong>${escapeHtml(option.label)}</strong>
                                    <div class="poll-bar">
                                        <span style="width:${Math.max(width, option.votes.length ? 8 : 0)}%"></span>
                                    </div>
                                </div>
                                <span>${option.votes.length}</span>
                            </button>
                        `;
                    }).join("")}
                </div>
            </article>
        `;
    }).join("");
}

function renderLeaderboard() {
    const leaderboard = App.getLeaderboard(state.db);

    elements.leaderboardGrid.innerHTML = leaderboard.map((student, index) => `
        <article class="leaderboard-item">
            <div>
                <span class="leaderboard-rank">#${index + 1}</span>
                <strong>${escapeHtml(student.name)}</strong>
                <p>${escapeHtml(student.headline || "Студент Inter School")}</p>
            </div>
            <div>
                <strong>${student.xp} XP</strong>
                <p>${student.streak} дней ритма</p>
            </div>
        </article>
    `).join("");
}

function renderPromos() {
    const campaigns = App.getActiveCampaigns(state.db);
    const relevantCampaigns = state.user.role === "teacher"
        ? campaigns.filter((campaign) => campaign.createdBy === state.user.id)
        : campaigns;

    elements.promoActionRow.innerHTML = state.user.role === "teacher"
        ? `<button class="ghost-button" type="button" data-action="open-create-campaign">Создать акцию</button>`
        : `<button class="ghost-button" type="button" data-action="open-wallet-modal">Пополнить счет</button>`;

    elements.campaignGrid.innerHTML = relevantCampaigns.length
        ? relevantCampaigns.map((campaign) => renderCampaignCard(campaign)).join("")
        : `
            <article class="empty-card">
                <div>
                    <strong>Активных акций пока нет</strong>
                    <p>${state.user.role === "teacher" ? "Запустите промокод и вернитесь сюда, чтобы отслеживать эффект." : "Следите за этим разделом: здесь появляются свежие скидки и спецпредложения."}</p>
                </div>
            </article>
        `;

    renderCouponWallet();
    renderRaffleZone();
    renderRewardHistory();
}

function renderCampaignCard(campaign) {
    const courseTitles = campaign.targetCourseIds
        .map((courseId) => App.resolveCourse(state.db, courseId))
        .filter(Boolean)
        .map((course) => course.title)
        .slice(0, 2);

    return `
        <article class="offer-card">
            <div class="offer-card__code">${escapeHtml(campaign.code)}</div>
            <span>${campaign.discountPercent}% скидка</span>
            <strong>${escapeHtml(campaign.title)}</strong>
            <p>${escapeHtml(campaign.description)}</p>
            <div class="offer-card__footer">
                <small>${escapeHtml(App.formatDate(campaign.expiresAt))}</small>
                <small>${escapeHtml(courseTitles.join(", ") || "Все курсы")}</small>
            </div>
        </article>
    `;
}

function renderCouponWallet() {
    if (state.user.role === "teacher") {
        const campaigns = getTeacherCampaigns();
        elements.couponWallet.innerHTML = campaigns.length
            ? campaigns.map((campaign) => `
                <article class="coupon-card">
                    <span>Покрытие</span>
                    <strong>${escapeHtml(campaign.title)}</strong>
                    <p>Курсов в акции: ${campaign.targetCourseIds.length}. Код ${campaign.code} действует до ${App.formatDate(campaign.expiresAt)}.</p>
                    <div class="coupon-card__footer">
                        <small>${campaign.discountPercent}% скидка</small>
                        <small>${escapeHtml(campaign.code)}</small>
                    </div>
                </article>
            `).join("")
            : `
                <article class="empty-card">
                    <div>
                        <strong>Пока нет ваших промокодов</strong>
                        <p>Создайте первую акцию и вернитесь сюда, чтобы видеть всю промо-полку в одном месте.</p>
                    </div>
                </article>
            `;
        return;
    }

    elements.couponWallet.innerHTML = state.user.inventoryCoupons.length
        ? state.user.inventoryCoupons.map((coupon) => `
            <article class="coupon-card">
                <div class="coupon-card__code">${escapeHtml(coupon.code)}</div>
                <span>${coupon.rewardType === "perk" ? "Бонус" : `${coupon.discountPercent}% скидка`}</span>
                <strong>${escapeHtml(coupon.title)}</strong>
                <p>${escapeHtml(coupon.rewardType === "perk"
                    ? `Это отдельный приз школы. Код действует до ${App.formatDate(coupon.expiresAt)} и подтверждает право на личный разбор.`
                    : `Сохраните код: он действует до ${App.formatDate(coupon.expiresAt)} и может пригодиться при следующей покупке.`)}</p>
                <div class="coupon-card__footer">
                    <small>${coupon.rewardType === "perk" ? "Персональная награда" : (coupon.targetCourseIds && coupon.targetCourseIds.length ? "Выборочные курсы" : "Широкое применение")}</small>
                    <small>Баланс: ${escapeHtml(App.formatMoney(state.user.wallet))}</small>
                </div>
            </article>
        `).join("")
        : `
            <article class="empty-card">
                <div>
                    <strong>Личных купонов пока нет</strong>
                    <p>Сходите в розыгрыш или следите за акциями школы, чтобы здесь появились бонусы.</p>
                </div>
            </article>
        `;
}

function renderRaffleZone() {
    if (state.user.role === "teacher") {
        const totalClaims = state.db.users
            .filter((user) => user.role === "student")
            .reduce((sum, student) => sum + student.raffleClaims.length, 0);

        elements.raffleZone.innerHTML = `
            <div class="raffle-stage">
                <div class="raffle-wheel" aria-hidden="true"></div>
                <div class="raffle-copy">
                    <strong>Розыгрыш как точка возврата студентов</strong>
                    <p>
                        Сейчас студенты уже могут крутить колесо призов. Это добавляет частые возвращения в кабинет,
                        дает поводы смотреть акции и хорошо стыкуется с продажей новых курсов.
                    </p>
                    <div class="dialog-stats">
                        <article class="dialog-stat">
                            <span>Участий</span>
                            <strong>${totalClaims}</strong>
                        </article>
                        <article class="dialog-stat">
                            <span>Активных призов</span>
                            <strong>${state.db.raffles[0]?.prizes.length || 0}</strong>
                        </article>
                    </div>
                </div>
            </div>
        `;
        return;
    }

    const claim = state.user.raffleClaims.find((item) => item.raffleId === "raffle-spring");

    elements.raffleZone.innerHTML = `
        <div class="raffle-stage">
            <div class="raffle-wheel" aria-hidden="true"></div>
            <div class="raffle-copy">
                <strong>${claim ? "Вы уже забрали свой приз" : "Можно крутить колесо"}</strong>
                <p>
                    ${claim
                        ? `Ваш текущий приз: ${claim.prizeLabel}. Результат сохранен в истории бонусов и может влиять на следующую покупку.`
                        : "Один розыгрыш за поток. Внутри могут быть скидки, XP, бонусы на учебный счет и личный разбор."}
                </p>
                <div class="dialog-actions">
                    <button class="primary-button" type="button" data-action="open-raffle-modal">
                        ${claim ? "Посмотреть приз" : "Крутить колесо"}
                    </button>
                    <button class="secondary-button" type="button" data-action="open-wallet-modal">Открыть счет</button>
                </div>
            </div>
        </div>
    `;
}

function renderRewardHistory() {
    if (state.user.role === "teacher") {
        const latestStudentRewards = state.db.users
            .filter((user) => user.role === "student")
            .flatMap((student) => student.raffleClaims.map((claim) => ({
                title: `${student.name}: ${claim.prizeLabel}`,
                text: "Получено в школьном розыгрыше",
                date: claim.claimedAt
            })))
            .sort((left, right) => new Date(right.date) - new Date(left.date))
            .slice(0, 5);

        elements.rewardHistory.innerHTML = latestStudentRewards.length
            ? latestStudentRewards.map((item) => `
                <article class="reward-card">
                    <div>
                        <strong>${escapeHtml(item.title)}</strong>
                        <p>${escapeHtml(item.text)}</p>
                    </div>
                    <small>${escapeHtml(App.formatDateTime(item.date))}</small>
                </article>
            `).join("")
            : `
                <article class="empty-card">
                    <div>
                        <strong>История бонусов пока пуста</strong>
                        <p>Как только студенты начнут забирать призы, это отобразится здесь.</p>
                    </div>
                </article>
            `;
        return;
    }

    const history = [
        ...state.user.raffleClaims.map((claim) => ({
            title: claim.prizeLabel,
            text: "Приз из розыгрыша Inter School",
            date: claim.claimedAt
        })),
        ...state.user.purchases.map((purchase) => {
            const course = App.resolveCourse(state.db, purchase.courseId);
            return {
                title: course ? course.title : "Курс",
                text: `Покупка за ${App.formatMoney(purchase.pricePaid)}`,
                date: purchase.purchasedAt
            };
        })
    ].sort((left, right) => new Date(right.date) - new Date(left.date));

    elements.rewardHistory.innerHTML = history.length
        ? history.map((item) => `
            <article class="reward-card">
                <div>
                    <strong>${escapeHtml(item.title)}</strong>
                    <p>${escapeHtml(item.text)}</p>
                </div>
                <small>${escapeHtml(App.formatDateTime(item.date))}</small>
            </article>
        `).join("")
        : `
            <article class="empty-card">
                <div>
                    <strong>Пока нет истории бонусов</strong>
                    <p>Купите курс или заберите приз в колесе, чтобы здесь появилась хронология.</p>
                </div>
            </article>
        `;
}

function renderWorkspace() {
    renderWorkspaceSummary();
    renderWorkspaceGrid();
    renderSupportGrid();
}

function renderWorkspaceSummary() {
    if (state.user.role === "teacher") {
        const ownCourses = getOwnCourses();
        const cards = [
            { label: "Под управлением", value: `${ownCourses.length} курса`, text: "Все ваши опубликованные программы" },
            { label: "Мои акции", value: `${getTeacherCampaigns().length}`, text: "Активные промокоды и спецпредложения" },
            { label: "Мои посты", value: `${state.db.posts.filter((post) => post.userId === state.user.id).length}`, text: "Что уже опубликовано в сообществе" },
            { label: "Моя выручка", value: App.formatMoney(ownCourses.reduce((sum, course) => sum + App.getCourseRevenue(state.db, course.id), 0)), text: "Сумма покупок по вашим курсам" }
        ];

        elements.workspaceSummary.innerHTML = cards.map(renderMetricCard).join("");
        return;
    }

    const purchasedCourses = getPurchasedCourses();
    const completedLessons = purchasedCourses.reduce((sum, course) => sum + App.getStudentProgress(state.user, course).completedCount, 0);
    const cards = [
        { label: "Учебный счет", value: App.formatMoney(state.user.wallet), text: "Доступен для новых покупок" },
        { label: "Купленные курсы", value: `${purchasedCourses.length}`, text: "Активные оплачиваемые программы" },
        { label: "Завершенные уроки", value: `${completedLessons}`, text: "Все уроки, которые вы уже закрыли" },
        { label: "Стрик", value: `${state.user.streak} дней`, text: "Серия регулярных заходов и прогресса" }
    ];

    elements.workspaceSummary.innerHTML = cards.map(renderMetricCard).join("");
}

function renderWorkspaceGrid() {
    const cards = state.user.role === "teacher"
        ? getTeacherWorkspaceCards()
        : getStudentWorkspaceCards();

    elements.workspaceGrid.innerHTML = cards.map((card) => `
        <article class="insight-card">
            <strong>${escapeHtml(card.title)}</strong>
            <p>${escapeHtml(card.text)}</p>
            ${card.action ? `
                <div class="stack-card__actions">
                    <button
                        class="mini-action"
                        type="button"
                        data-action="${card.action}"
                        ${card.courseId ? `data-course-id="${card.courseId}"` : ""}
                    >
                        ${escapeHtml(card.label)}
                    </button>
                </div>
            ` : ""}
        </article>
    `).join("");
}

function renderSupportGrid() {
    const items = state.db.supportOffers.filter((item) => item.role === "all" || item.role === state.user.role);

    elements.supportGrid.innerHTML = items.map((item) => `
        <article class="support-card">
            <span>${escapeHtml(item.meta)}</span>
            <strong>${escapeHtml(item.title)}</strong>
            <p>${escapeHtml(item.description)}</p>
        </article>
    `).join("");
}

function openModal(content) {
    elements.modalContent.innerHTML = content;
    elements.modal.hidden = false;
    document.body.classList.add("modal-open");
}

function closeModal() {
    elements.modal.hidden = true;
    elements.modalContent.innerHTML = "";
    document.body.classList.remove("modal-open");
}

function openProfileModal() {
    const purchasedCourses = getPurchasedCourses();
    const ownCourses = getOwnCourses();
    const courseCount = state.user.role === "teacher" ? ownCourses.length : purchasedCourses.length;
    const secondMetricLabel = state.user.role === "teacher" ? "Мои акции" : "XP";
    const secondMetricValue = state.user.role === "teacher" ? `${getTeacherCampaigns().length}` : `${state.user.xp}`;

    openModal(`
        <div class="dialog-layout">
            <header class="dialog-header">
                <span class="status-pill">${escapeHtml(App.getRoleLabel(state.user.role))}</span>
                <h2 class="dialog-title">${escapeHtml(state.user.name)}</h2>
                <p class="dialog-copy">${escapeHtml(state.user.bio || "Профиль пользователя Inter School.")}</p>
            </header>

            <div class="dialog-stats">
                <article class="dialog-stat">
                    <span>Email</span>
                    <strong>${escapeHtml(state.user.email)}</strong>
                </article>
                <article class="dialog-stat">
                    <span>Город</span>
                    <strong>${escapeHtml(state.user.city)}</strong>
                </article>
                <article class="dialog-stat">
                    <span>${secondMetricLabel}</span>
                    <strong>${escapeHtml(secondMetricValue)}</strong>
                </article>
                <article class="dialog-stat">
                    <span>${state.user.role === "teacher" ? "Курсов" : "Покупок"}</span>
                    <strong>${courseCount}</strong>
                </article>
            </div>
        </div>
    `);
}

function openCourseModal(courseId) {
    const course = App.resolveCourse(state.db, courseId);

    if (!course) {
        return;
    }

    const lessons = App.flattenLessons(course);
    const teacherName = App.resolveTeacherName(state.db, course.teacherId);
    const enrollments = App.getEnrollmentCount(state.db, course.id);
    const activeCampaigns = App.getActiveCampaigns(state.db).filter((campaign) => campaign.targetCourseIds.includes(course.id));
    const isOwned = state.user.role === "student" && App.isStudentEnrolled(state.user, course.id);
    const isManaged = state.user.role === "teacher" && App.isTeacherOwner(state.user, course);
    const progress = state.user.role === "student" ? App.getStudentProgress(state.user, course) : null;

    openModal(`
        <div class="dialog-layout">
            <header class="dialog-header">
                <div class="badge-row">
                    <span class="badge badge--mint">${escapeHtml(course.category)}</span>
                    <span class="badge">${escapeHtml(course.level)}</span>
                    ${activeCampaigns[0] ? `<span class="badge badge--accent">${activeCampaigns[0].discountPercent}% скидка по ${escapeHtml(activeCampaigns[0].code)}</span>` : ""}
                </div>
                <h2 class="dialog-title">${escapeHtml(course.title)}</h2>
                <p class="dialog-copy">${escapeHtml(course.description)}</p>
            </header>

            <div class="dialog-stats">
                <article class="dialog-stat">
                    <span>Преподаватель</span>
                    <strong>${escapeHtml(teacherName)}</strong>
                </article>
                <article class="dialog-stat">
                    <span>Стоимость</span>
                    <strong>${escapeHtml(App.formatMoney(course.price))}</strong>
                </article>
                <article class="dialog-stat">
                    <span>Модули и уроки</span>
                    <strong>${course.modules.length} / ${lessons.length}</strong>
                </article>
                <article class="dialog-stat">
                    <span>${state.user.role === "teacher" ? "Покупок" : "Ваш статус"}</span>
                    <strong>${state.user.role === "teacher" ? enrollments : (isOwned ? `${progress.percent}%` : "Не куплен")}</strong>
                </article>
            </div>

            <div class="course-modal-columns">
                <div class="module-grid">
                    ${course.modules.map((module) => renderModuleCard(course, module, isOwned, progress)).join("")}
                </div>
                <div class="module-grid">
                    <article class="note-card">
                        <strong>Что внутри</strong>
                        <p>${escapeHtml(course.summary)}</p>
                    </article>
                    <article class="note-card">
                        <strong>Бонус курса</strong>
                        <p>${escapeHtml(course.bonus)}</p>
                    </article>
                    <article class="note-card">
                        <strong>${state.user.role === "teacher" ? "Статистика курса" : "Доступ и акции"}</strong>
                        <p>
                            ${state.user.role === "teacher"
                                ? `Выручка: ${App.formatMoney(App.getCourseRevenue(state.db, course.id))}. Средний прогресс: ${getAverageCourseProgress(course)}%.`
                                : activeCampaigns.length
                                    ? `Сейчас для курса доступны коды: ${activeCampaigns.map((campaign) => campaign.code).join(", ")}.`
                                    : "Активных промокодов для этого курса сейчас нет."}
                        </p>
                    </article>
                </div>
            </div>

            ${renderCourseDialogFooter(course, isOwned, isManaged, activeCampaigns)}
        </div>
    `);
}

function renderModuleCard(course, module, isOwned, progress) {
    const completedSet = new Set(progress ? progress.completedLessonIds : []);

    return `
        <article class="module-card">
            <h3>${escapeHtml(module.title)}</h3>
            <p>${escapeHtml(module.goal)}</p>
            <div class="lesson-list">
                ${module.lessons.map((lesson) => {
                    const isComplete = completedSet.has(lesson.id);

                    if (state.user.role === "student" && isOwned) {
                        return `
                            <button
                                class="lesson-button ${isComplete ? "is-complete" : ""}"
                                type="button"
                                data-action="toggle-lesson"
                                data-course-id="${course.id}"
                                data-lesson-id="${lesson.id}"
                            >
                                <span class="lesson-title">${escapeHtml(lesson.title)}</span>
                                <span class="lesson-meta">${escapeHtml(lesson.duration)} · ${escapeHtml(lesson.format)} · ${isComplete ? "завершено" : "отметить урок"}</span>
                            </button>
                        `;
                    }

                    return `
                        <div class="lesson-button ${isComplete ? "is-complete" : ""}">
                            <span class="lesson-title">${escapeHtml(lesson.title)}</span>
                            <span class="lesson-meta">${escapeHtml(lesson.duration)} · ${escapeHtml(lesson.format)}</span>
                        </div>
                    `;
                }).join("")}
            </div>
        </article>
    `;
}

function renderCourseDialogFooter(course, isOwned, isManaged, activeCampaigns) {
    if (state.user.role === "teacher") {
        return `
            <div class="dialog-footer">
                ${isManaged ? `<button class="primary-button" type="button" data-action="open-create-campaign" data-course-id="${course.id}">Сделать акцию для курса</button>` : ""}
                <button class="secondary-button" type="button" data-action="open-post-modal">Написать пост об этом курсе</button>
            </div>
        `;
    }

    if (isOwned) {
        const progress = App.getStudentProgress(state.user, course);
        return `
            <div class="dialog-footer">
                <span class="status-pill">Прогресс: ${progress.completedCount}/${progress.totalLessons} уроков · ${progress.completedModules}/${progress.totalModules} модулей</span>
                <button class="secondary-button" type="button" data-action="open-raffle-modal">Открыть розыгрыш</button>
            </div>
        `;
    }

    const campaignHint = activeCampaigns.length
        ? `Доступны коды: ${activeCampaigns.map((campaign) => campaign.code).join(", ")}.`
        : "Можно купить без промокода или использовать личный купон из кошелька.";

    return `
        <form class="dialog-layout" data-form="purchase-course" data-course-id="${course.id}">
            <label class="field">
                <span>Промокод</span>
                <input type="text" name="couponCode" placeholder="Например, WAVE15 или ваш личный код">
                <p class="text-helper">${escapeHtml(campaignHint)}</p>
            </label>
            <div class="dialog-footer">
                <button class="primary-button" type="submit">Купить за ${escapeHtml(App.formatMoney(course.price))}</button>
                <button class="secondary-button" type="button" data-action="open-wallet-modal">Пополнить счет</button>
            </div>
        </form>
    `;
}

function openPostModal() {
    openModal(`
        <form class="dialog-layout" data-form="create-post">
            <header class="dialog-header">
                <span class="status-pill">Сообщество</span>
                <h2 class="dialog-title">Новый пост</h2>
                <p class="dialog-copy">Добавьте анонс, вопрос, идею или отчет о прогрессе, чтобы в ленте было больше жизни и взаимодействия.</p>
            </header>

            <div class="form-grid">
                <label class="field">
                    <span>Заголовок</span>
                    <input type="text" name="title" placeholder="Например, хочу еще один розыгрыш по аналитике">
                </label>
                <label class="field">
                    <span>Тип</span>
                    <select name="type">
                        <option value="progress">Прогресс</option>
                        <option value="idea">Идея</option>
                        <option value="question">Вопрос</option>
                        <option value="announcement">Анонс</option>
                    </select>
                </label>
            </div>

            <label class="field">
                <span>Текст</span>
                <textarea name="text" placeholder="Что происходит, что вы предлагаете или какую идею хотите обсудить?"></textarea>
            </label>

            <div class="dialog-footer">
                <button class="primary-button" type="submit">Опубликовать</button>
                <button class="secondary-button" type="button" data-action="close-modal">Отмена</button>
            </div>
        </form>
    `);
}

function openWalletModal() {
    openModal(`
        <form class="dialog-layout" data-form="topup-wallet">
            <header class="dialog-header">
                <span class="status-pill">Учебный счет</span>
                <h2 class="dialog-title">Пополнение баланса</h2>
                <p class="dialog-copy">В этом прототипе баланс пополняется локально и сразу доступен для покупки платных курсов.</p>
            </header>

            <div class="badge-row">
                <button class="mini-action" type="button" data-action="set-topup-value" data-amount="5000">5 000 ₸</button>
                <button class="mini-action" type="button" data-action="set-topup-value" data-amount="10000">10 000 ₸</button>
                <button class="mini-action" type="button" data-action="set-topup-value" data-amount="15000">15 000 ₸</button>
            </div>

            <label class="field">
                <span>Сумма</span>
                <input type="number" id="topUpAmount" name="amount" min="1000" step="100" placeholder="Например, 8000">
            </label>

            <div class="dialog-footer">
                <button class="primary-button" type="submit">Пополнить</button>
                <button class="secondary-button" type="button" data-action="close-modal">Закрыть</button>
            </div>
        </form>
    `);
}

function openCreateCourseModal() {
    state.builderModuleIndex = 0;

    openModal(`
        <form class="dialog-layout" data-form="create-course">
            <header class="dialog-header">
                <span class="status-pill">Конструктор курса</span>
                <h2 class="dialog-title">Новый оплачиваемый курс</h2>
                <p class="dialog-copy">Соберите курс, задайте цену и разбейте его по модулям. Внутри каждого модуля можно перечислить уроки по одному в строке.</p>
            </header>

            <div class="form-grid">
                <label class="field">
                    <span>Название</span>
                    <input type="text" name="title" placeholder="Например, Frontend Sprint">
                </label>
                <label class="field">
                    <span>Категория</span>
                    <input type="text" name="category" placeholder="Например, Веб-разработка">
                </label>
                <label class="field">
                    <span>Уровень</span>
                    <input type="text" name="level" placeholder="Например, Start / Pro / Soft Skills">
                </label>
                <label class="field">
                    <span>Стоимость</span>
                    <input type="number" name="price" min="1000" step="100" placeholder="12900">
                </label>
                <label class="field">
                    <span>Мест</span>
                    <input type="number" name="seats" min="5" step="1" placeholder="25">
                </label>
                <label class="field">
                    <span>Короткое описание</span>
                    <input type="text" name="summary" placeholder="О чем курс и почему он ценен">
                </label>
            </div>

            <label class="field">
                <span>Полное описание</span>
                <textarea name="description" placeholder="Опишите формат, бонусы, логику курса и впечатление, которое он должен давать."></textarea>
            </label>

            <div class="panel-head panel-head--split">
                <div>
                    <p class="mini-label">Структура обучения</p>
                    <h2>Модули и уроки</h2>
                </div>
                <button class="ghost-button" type="button" data-action="add-builder-module">Добавить модуль</button>
            </div>

            <div class="module-form-list" id="moduleFormList"></div>

            <div class="dialog-footer">
                <button class="primary-button" type="submit">Опубликовать курс</button>
                <button class="secondary-button" type="button" data-action="close-modal">Отмена</button>
            </div>
        </form>
    `);

    appendBuilderModule({
        title: "Модуль 1. Запуск",
        goal: "Погружение и первые пять занятий.",
        lessons: "Урок 1\nУрок 2\nУрок 3\nУрок 4\nУрок 5"
    });
    appendBuilderModule({
        title: "Модуль 2. Практика",
        goal: "Углубление и закрепление через практику.",
        lessons: "Урок 1\nУрок 2\nУрок 3\nУрок 4\nУрок 5"
    });
}

function openCreateCampaignModal(preselectedCourseId) {
    state.preferredCampaignCourseId = preselectedCourseId || "";
    const ownCourses = getOwnCourses();

    openModal(`
        <form class="dialog-layout" data-form="create-campaign">
            <header class="dialog-header">
                <span class="status-pill">Акция</span>
                <h2 class="dialog-title">Новый промокод</h2>
                <p class="dialog-copy">Запустите скидку для одного или нескольких ваших курсов. Это появится в витрине акций у студентов.</p>
            </header>

            <div class="form-grid">
                <label class="field">
                    <span>Название акции</span>
                    <input type="text" name="title" placeholder="Например, Летний старт">
                </label>
                <label class="field">
                    <span>Промокод</span>
                    <input type="text" name="code" placeholder="SUMMER15">
                </label>
                <label class="field">
                    <span>Скидка, %</span>
                    <input type="number" name="discountPercent" min="5" max="70" step="1" placeholder="15">
                </label>
                <label class="field">
                    <span>Описание</span>
                    <input type="text" name="description" placeholder="Для новых студентов и быстрых покупок">
                </label>
            </div>

            <div class="module-form-card">
                <h3>К каким курсам применить</h3>
                <p>Можно выбрать сразу несколько платных курсов.</p>
                <div class="module-form-list">
                    ${ownCourses.map((course) => `
                        <label class="lesson-button">
                            <span class="lesson-title">
                                <input
                                    type="checkbox"
                                    name="targetCourseIds"
                                    value="${course.id}"
                                    ${state.preferredCampaignCourseId === course.id ? "checked" : ""}
                                >
                                ${escapeHtml(course.title)}
                            </span>
                            <span class="lesson-meta">${escapeHtml(course.category)} · ${escapeHtml(App.formatMoney(course.price))}</span>
                        </label>
                    `).join("")}
                </div>
            </div>

            <div class="dialog-footer">
                <button class="primary-button" type="submit">Опубликовать акцию</button>
                <button class="secondary-button" type="button" data-action="close-modal">Отмена</button>
            </div>
        </form>
    `);
}

function openRaffleModal() {
    const claim = state.user.raffleClaims.find((item) => item.raffleId === "raffle-spring");
    const prizeText = state.lastRafflePrize ? state.lastRafflePrize.label : (claim ? claim.prizeLabel : "");

    openModal(`
        <div class="dialog-layout">
            <header class="dialog-header">
                <span class="status-pill">Колесо Inter School</span>
                <h2 class="dialog-title">${claim ? "Ваш приз уже сохранен" : "Большой студенческий розыгрыш"}</h2>
                <p class="dialog-copy">
                    ${claim
                        ? `Ваш приз: ${prizeText}. Он уже учтен в системе и виден в истории бонусов.`
                        : "Раз в поток можно крутануть колесо и получить бонус на счет, XP, скидку или персональный разбор."}
                </p>
            </header>

            <div class="raffle-stage">
                <div class="raffle-wheel" aria-hidden="true"></div>
                <div class="raffle-copy">
                    <strong>${claim ? "Розыгрыш уже завершен" : "Готовы рискнуть?"}</strong>
                    <p>
                        ${claim
                            ? "Можно использовать приз при следующей покупке или просто открыть раздел акций, чтобы посмотреть, что доступно прямо сейчас."
                            : "После нажатия приз сразу начислится: кошелек, XP или персональный купон обновятся автоматически."}
                    </p>
                    <div class="dialog-actions">
                        ${claim
                            ? `<button class="secondary-button" type="button" data-action="close-modal">Закрыть</button>`
                            : `<button class="primary-button" type="button" data-action="claim-raffle">Крутить колесо</button>`}
                        <button class="secondary-button" type="button" data-action="open-wallet-modal">Счет</button>
                    </div>
                </div>
            </div>
        </div>
    `);
}

function appendBuilderModule(preset) {
    const list = document.getElementById("moduleFormList");

    if (!list) {
        return;
    }

    state.builderModuleIndex += 1;

    const wrapper = document.createElement("article");
    wrapper.className = "module-form-card";
    wrapper.dataset.moduleCard = "true";
    wrapper.innerHTML = `
        <div class="module-form-card__top">
            <h3>Модуль ${state.builderModuleIndex}</h3>
            <button class="mini-action" type="button" data-action="remove-builder-module">Убрать</button>
        </div>
        <div class="field">
            <span>Название модуля</span>
            <input type="text" name="moduleTitle" value="${escapeAttribute(preset?.title || "")}" placeholder="Например, Модуль 1. Основа">
        </div>
        <div class="field">
            <span>Цель модуля</span>
            <input type="text" name="moduleGoal" value="${escapeAttribute(preset?.goal || "")}" placeholder="Что студент должен унести после блока">
        </div>
        <div class="field">
            <span>Уроки</span>
            <textarea name="moduleLessons" placeholder="Один урок в каждой строке">${escapeHtml(preset?.lessons || "")}</textarea>
            <p class="text-helper">Пример: если хотите пять занятий в модуле, просто добавьте пять строк.</p>
        </div>
    `;

    list.appendChild(wrapper);
}

function removeBuilderModule(target) {
    const moduleCard = target.closest("[data-module-card]");
    const list = document.getElementById("moduleFormList");

    if (!moduleCard || !list) {
        return;
    }

    if (list.children.length === 1) {
        showToast("Нужен хотя бы один модуль.", true);
        return;
    }

    moduleCard.remove();
}

function setTopUpValue(amount) {
    const input = document.getElementById("topUpAmount");

    if (input) {
        input.value = amount || "";
    }
}

function submitPurchaseForm(form) {
    const result = App.purchaseCourse(state.user.id, form.dataset.courseId, new FormData(form).get("couponCode"));

    if (!result.ok) {
        showToast(result.message, true);
        return;
    }

    showToast(result.message);
    closeModal();
    state.activeTab = "courses";
    refreshApp();
}

function submitTopUpForm(form) {
    const result = App.topUpWallet(state.user.id, Number(new FormData(form).get("amount")));

    if (!result.ok) {
        showToast(result.message, true);
        return;
    }

    showToast(result.message);
    closeModal();
    refreshApp();
}

function submitPostForm(form) {
    const result = App.createPost(state.user.id, {
        title: new FormData(form).get("title"),
        type: new FormData(form).get("type"),
        text: new FormData(form).get("text")
    });

    if (!result.ok) {
        showToast(result.message, true);
        return;
    }

    showToast(result.message);
    closeModal();
    state.activeTab = "community";
    refreshApp();
}

function submitCourseForm(form) {
    const formData = new FormData(form);
    const modules = Array.from(form.querySelectorAll("[data-module-card]")).map((card) => ({
        title: card.querySelector('[name="moduleTitle"]')?.value || "",
        goal: card.querySelector('[name="moduleGoal"]')?.value || "",
        lessons: String(card.querySelector('[name="moduleLessons"]')?.value || "")
            .split(/\r?\n/)
            .map((item) => item.trim())
            .filter(Boolean)
    }));

    const result = App.createCourse(state.user.id, {
        title: formData.get("title"),
        category: formData.get("category"),
        level: formData.get("level"),
        price: formData.get("price"),
        seats: formData.get("seats"),
        summary: formData.get("summary"),
        description: formData.get("description"),
        modules
    });

    if (!result.ok) {
        showToast(result.message, true);
        return;
    }

    showToast(result.message);
    closeModal();
    state.activeTab = "courses";
    refreshApp();
}

function submitCampaignForm(form) {
    const formData = new FormData(form);
    const result = App.createCampaign(state.user.id, {
        title: formData.get("title"),
        code: formData.get("code"),
        description: formData.get("description"),
        discountPercent: formData.get("discountPercent"),
        targetCourseIds: formData.getAll("targetCourseIds")
    });

    if (!result.ok) {
        showToast(result.message, true);
        return;
    }

    showToast(result.message);
    closeModal();
    state.activeTab = "promos";
    refreshApp();
}

function toggleLesson(courseId, lessonId) {
    const result = App.toggleLessonCompletion(state.user.id, courseId, lessonId);

    if (!result.ok) {
        showToast(result.message, true);
        return;
    }

    showToast(result.message);
    refreshApp();
    openCourseModal(courseId);
}

function toggleLike(postId) {
    const result = App.togglePostLike(state.user.id, postId);

    if (!result.ok) {
        showToast(result.message, true);
        return;
    }

    refreshApp();
}

function votePoll(pollId, optionId) {
    const result = App.votePoll(state.user.id, pollId, optionId);

    if (!result.ok) {
        showToast(result.message, true);
        return;
    }

    showToast(result.message);
    refreshApp();
}

function claimRaffle() {
    const result = App.claimRaffle(state.user.id, "raffle-spring");

    if (!result.ok) {
        showToast(result.message, true);
        return;
    }

    state.lastRafflePrize = result.prize;
    showToast(result.message);
    refreshApp();
    openRaffleModal();
}

function getPurchasedCourses() {
    return state.db.courses.filter((course) => App.isStudentEnrolled(state.user, course.id));
}

function getOwnCourses() {
    return state.db.courses.filter((course) => App.isTeacherOwner(state.user, course));
}

function getTeacherCampaigns() {
    return App.getActiveCampaigns(state.db).filter((campaign) => campaign.createdBy === state.user.id);
}

function getFilteredCourses() {
    const allCourses = state.db.courses.slice().sort((left, right) => new Date(right.createdAt) - new Date(left.createdAt));

    if (state.user.role === "teacher") {
        if (state.courseFilter === "mine") {
            return allCourses.filter((course) => App.isTeacherOwner(state.user, course));
        }

        if (state.courseFilter === "fresh") {
            return allCourses.filter((course) => {
                const days = (Date.now() - new Date(course.createdAt).getTime()) / (1000 * 60 * 60 * 24);
                return days <= 14;
            });
        }

        return allCourses;
    }

    if (state.courseFilter === "mine") {
        return allCourses.filter((course) => App.isStudentEnrolled(state.user, course.id));
    }

    if (state.courseFilter === "discount") {
        return allCourses.filter((course) => Boolean(getBestCampaignForCourse(course.id)) || hasPersonalCouponForCourse(course.id));
    }

    return allCourses.sort((left, right) => {
        const leftOwned = App.isStudentEnrolled(state.user, left.id) ? 1 : 0;
        const rightOwned = App.isStudentEnrolled(state.user, right.id) ? 1 : 0;
        return rightOwned - leftOwned;
    });
}

function getBestCampaignForCourse(courseId) {
    const campaignList = App.getActiveCampaigns(state.db)
        .filter((campaign) => campaign.targetCourseIds.includes(courseId))
        .sort((left, right) => right.discountPercent - left.discountPercent);

    return campaignList[0] || null;
}

function hasPersonalCouponForCourse(courseId) {
    return state.user.inventoryCoupons.some((coupon) =>
        !coupon.targetCourseIds || coupon.targetCourseIds.length === 0 || coupon.targetCourseIds.includes(courseId)
    );
}

function getAverageCourseProgress(course) {
    const studentUsers = state.db.users.filter((user) => user.role === "student" && App.isStudentEnrolled(user, course.id));

    if (!studentUsers.length) {
        return 0;
    }

    return Math.round(studentUsers.reduce((sum, student) => sum + App.getStudentProgress(student, course).percent, 0) / studentUsers.length);
}

function getAverageModuleProgress(course, module) {
    const students = state.db.users.filter((user) => user.role === "student" && App.isStudentEnrolled(user, course.id));

    if (!students.length) {
        return 0;
    }

    const lessonIds = module.lessons.map((lesson) => lesson.id);

    const average = students.reduce((sum, student) => {
        const completed = new Set(App.getStudentProgress(student, course).completedLessonIds);
        const completedInModule = lessonIds.filter((id) => completed.has(id)).length;
        return sum + Math.round((completedInModule / lessonIds.length) * 100);
    }, 0);

    return Math.round(average / students.length);
}

function getStudentModuleProgress(course, module) {
    const progress = App.getStudentProgress(state.user, course);
    const completed = new Set(progress.completedLessonIds);
    const done = module.lessons.filter((lesson) => completed.has(lesson.id)).length;
    return module.lessons.length ? Math.round((done / module.lessons.length) * 100) : 0;
}

function getNextLesson() {
    const purchased = getPurchasedCourses();

    for (const course of purchased) {
        const nextLesson = getNextLessonForCourse(course);

        if (nextLesson) {
            return nextLesson;
        }
    }

    return null;
}

function getNextLessonForCourse(course) {
    const progress = App.getStudentProgress(state.user, course);
    const completed = new Set(progress.completedLessonIds);

    for (const module of course.modules) {
        for (const lesson of module.lessons) {
            if (!completed.has(lesson.id)) {
                return { course, module, lesson };
            }
        }
    }

    return null;
}

function getStudentWorkspaceCards() {
    const nextLesson = getNextLesson();
    const leaderboard = App.getLeaderboard(state.db);
    const currentRank = leaderboard.findIndex((student) => student.id === state.user.id) + 1;
    const topStudent = leaderboard[0];

    return [
        {
            title: "Следующий учебный шаг",
            text: nextLesson
                ? `${nextLesson.course.title}: откройте урок «${nextLesson.lesson.title}» в модуле «${nextLesson.module.title}».`
                : "Все купленные курсы завершены. Пора брать новый платный трек."
        },
        {
            title: "Гонка за рейтингом",
            text: topStudent
                ? `Ваше место сейчас: ${currentRank || "вне топа"}. До лидера ${Math.max(0, topStudent.xp - state.user.xp)} XP.`
                : "Рейтинг скоро наполнится новыми студентами."
        },
        {
            title: "Личный купон",
            text: state.user.inventoryCoupons[0]
                ? `У вас есть код ${state.user.inventoryCoupons[0].code}. Это хороший момент докупить еще один курс.`
                : "Пока личных купонов нет. Их можно выиграть в розыгрыше или получить через активность."
        },
        {
            title: "Сделать кабинет живее",
            text: "Опубликуйте пост о прогрессе, зайдите в розыгрыш и отметьте несколько уроков подряд, чтобы платформа ощущалась как движение, а не ожидание.",
            action: "open-post-modal",
            label: "Написать пост"
        }
    ];
}

function getTeacherWorkspaceCards() {
    const ownCourses = getOwnCourses();
    const weakestCourse = ownCourses.slice().sort((left, right) => getAverageCourseProgress(left) - getAverageCourseProgress(right))[0];
    const noPromoCourse = ownCourses.find((course) => !getTeacherCampaigns().some((campaign) => campaign.targetCourseIds.includes(course.id)));

    return [
        {
            title: "Следующий продуктовый шаг",
            text: weakestCourse
                ? `Курс «${weakestCourse.title}» сейчас идет слабее остальных. Ему может помочь новый первый модуль, акция или пост-анонс.`
                : "Опубликуйте первый курс, чтобы начать собирать данные."
        },
        {
            title: "Разогреть витрину",
            text: noPromoCourse
                ? `Для курса «${noPromoCourse.title}» пока нет акции. Промокод может добавить продаж и заметности.`
                : "У всех ваших курсов уже есть активная поддержка или промо-механика."
        },
        {
            title: "Добавить новую точку интереса",
            text: "Студенты дольше задерживаются в платформе, когда вместе работают посты, розыгрыши, события и понятная модульная карта курса.",
            action: "open-post-modal",
            label: "Опубликовать анонс"
        },
        {
            title: "Собрать новый курс",
            text: "Если хочется расширить проект, сейчас можно быстро добавить еще один оплачиваемый трек с любой структурой модулей.",
            action: "open-create-course",
            label: "Добавить курс"
        }
    ];
}

function getFirstAvailableCourseId() {
    return state.db.courses[0]?.id || "";
}

function renderMetricCard(card) {
    return `
        <article class="metric-card">
            <span>${escapeHtml(card.label)}</span>
            <strong>${escapeHtml(card.value)}</strong>
            <p>${escapeHtml(card.text)}</p>
        </article>
    `;
}

function showToast(message, isError) {
    const existing = document.querySelector(".toast-shell");

    if (existing) {
        existing.remove();
    }

    const shell = document.createElement("div");
    shell.className = "toast-shell";
    shell.innerHTML = `
        <div class="toast ${isError ? "toast--error" : ""}">
            ${escapeHtml(message)}
        </div>
    `;

    document.body.appendChild(shell);

    window.setTimeout(() => {
        shell.classList.add("is-visible");
    }, 10);

    window.setTimeout(() => {
        shell.classList.remove("is-visible");
        window.setTimeout(() => shell.remove(), 220);
    }, 2800);
}

function escapeHtml(value) {
    return String(value ?? "")
        .replaceAll("&", "&amp;")
        .replaceAll("<", "&lt;")
        .replaceAll(">", "&gt;")
        .replaceAll('"', "&quot;")
        .replaceAll("'", "&#39;");
}

function escapeAttribute(value) {
    return escapeHtml(value).replaceAll("\n", "&#10;");
}
