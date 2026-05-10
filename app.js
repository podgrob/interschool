(() => {
    const STORAGE_KEYS = {
        db: "inter-school-db-v3",
        session: "inter-school-session-v3"
    };

    const SCHOOL_NAME = "Inter School";
    const XP_PER_LESSON = 45;
    const COURSE_COMPLETION_BONUS = 600;

    const DEFAULT_DB = {
        school: {
            name: SCHOOL_NAME,
            season: "Летний поток 2026",
            tagline: "Школа, где курсы продаются, занятия живут по модулям, а студентам интересно возвращаться каждый день.",
            focus: "Запуск оплачиваемых интенсивов, сильная статистика и много живого интерактива."
        },
        users: [
            {
                id: "teacher-demo",
                role: "teacher",
                name: "Марина Волкова",
                email: "teacher@interschool.demo",
                password: "teacher123",
                city: "Кызылорда",
                headline: "Куратор продуктовых интенсивов",
                bio: "Веду платные треки, собираю сильные модульные программы и люблю, когда аналитика помогает принимать решения, а не пылится в таблице.",
                createdAt: "2026-05-01T09:00:00.000Z",
                managedCourseIds: ["course-design-lab", "course-analytics-lab", "course-speaking-lab"],
                wallet: 0,
                xp: 0,
                streak: 0,
                purchases: [],
                progress: {},
                inventoryCoupons: [],
                raffleClaims: [],
                likedPostIds: []
            },
            {
                id: "student-demo",
                role: "student",
                name: "Алина Турсун",
                email: "student@interschool.demo",
                password: "student123",
                city: "Кызылорда",
                headline: "10 класс, digital track",
                bio: "Собираю портфолио, люблю командные разборы и хочу, чтобы обучение ощущалось как большое приключение, а не список скучных кнопок.",
                createdAt: "2026-05-02T11:20:00.000Z",
                managedCourseIds: [],
                wallet: 30200,
                xp: 1480,
                streak: 9,
                purchases: [
                    {
                        courseId: "course-design-lab",
                        basePrice: 12900,
                        pricePaid: 10965,
                        codeUsed: "WAVE15",
                        purchasedAt: "2026-05-03T16:15:00.000Z"
                    }
                ],
                progress: {
                    "course-design-lab": {
                        completedLessonIds: [
                            "design-m1-l1",
                            "design-m1-l2",
                            "design-m1-l3",
                            "design-m1-l4",
                            "design-m2-l1"
                        ],
                        notes: "Нужно добить второй модуль и собрать финальный экран для кейса.",
                        lastViewedAt: "2026-05-09T19:35:00.000Z",
                        completionBonusClaimed: false
                    }
                },
                inventoryCoupons: [
                    {
                        id: "coupon-personal-mentor",
                        title: "Персональная скидка на второй курс",
                        code: "ALINA10",
                        discountPercent: 10,
                        expiresAt: "2026-05-25T23:59:59.000Z",
                        targetCourseIds: ["course-analytics-lab", "course-speaking-lab"]
                    }
                ],
                raffleClaims: [],
                likedPostIds: ["post-announcement", "post-student-win"]
            },
            {
                id: "student-nika",
                role: "student",
                name: "Ника Егорова",
                email: "nika@interschool.demo",
                password: "nika123",
                city: "Астана",
                headline: "9 класс, visual storytelling",
                bio: "Тащу командные проекты и люблю, когда у курса сильная визуальная подача.",
                createdAt: "2026-04-22T10:00:00.000Z",
                managedCourseIds: [],
                wallet: 18600,
                xp: 1810,
                streak: 14,
                purchases: [
                    {
                        courseId: "course-design-lab",
                        basePrice: 12900,
                        pricePaid: 12900,
                        codeUsed: null,
                        purchasedAt: "2026-04-25T12:00:00.000Z"
                    },
                    {
                        courseId: "course-speaking-lab",
                        basePrice: 9800,
                        pricePaid: 9800,
                        codeUsed: null,
                        purchasedAt: "2026-05-01T14:00:00.000Z"
                    }
                ],
                progress: {
                    "course-design-lab": {
                        completedLessonIds: [
                            "design-m1-l1",
                            "design-m1-l2",
                            "design-m1-l3",
                            "design-m1-l4",
                            "design-m1-l5",
                            "design-m2-l1",
                            "design-m2-l2",
                            "design-m2-l3"
                        ],
                        notes: "",
                        lastViewedAt: "2026-05-08T18:10:00.000Z",
                        completionBonusClaimed: false
                    },
                    "course-speaking-lab": {
                        completedLessonIds: [
                            "speak-m1-l1",
                            "speak-m1-l2",
                            "speak-m1-l3"
                        ],
                        notes: "",
                        lastViewedAt: "2026-05-07T17:50:00.000Z",
                        completionBonusClaimed: false
                    }
                },
                inventoryCoupons: [],
                raffleClaims: [
                    {
                        raffleId: "raffle-spring",
                        prizeLabel: "900 XP",
                        claimedAt: "2026-05-06T12:00:00.000Z"
                    }
                ],
                likedPostIds: []
            },
            {
                id: "student-timur",
                role: "student",
                name: "Тимур Сабитов",
                email: "timur@interschool.demo",
                password: "timur123",
                city: "Шымкент",
                headline: "11 класс, analytics track",
                bio: "Люблю задачи на данные, презентации и крепкие итоговые отчеты.",
                createdAt: "2026-04-18T08:15:00.000Z",
                managedCourseIds: [],
                wallet: 15500,
                xp: 1680,
                streak: 11,
                purchases: [
                    {
                        courseId: "course-analytics-lab",
                        basePrice: 14500,
                        pricePaid: 12325,
                        codeUsed: "WAVE15",
                        purchasedAt: "2026-05-04T15:25:00.000Z"
                    }
                ],
                progress: {
                    "course-analytics-lab": {
                        completedLessonIds: [
                            "analytics-m1-l1",
                            "analytics-m1-l2",
                            "analytics-m1-l3",
                            "analytics-m1-l4",
                            "analytics-m2-l1"
                        ],
                        notes: "",
                        lastViewedAt: "2026-05-09T10:00:00.000Z",
                        completionBonusClaimed: false
                    }
                },
                inventoryCoupons: [],
                raffleClaims: [],
                likedPostIds: ["post-announcement"]
            }
        ],
        courses: [
            {
                id: "course-design-lab",
                title: "Design Lab: интерфейсы, которые хочется разглядывать",
                summary: "Платный курс по UX, композиции и живым экранам. Каждый модуль состоит из 5 занятий и завершается мини-проектом.",
                description: "От идеи и структуры до интерактива, эмоций и финального портфолио. Внутри разборы, микро-спринты, живые ревью и обязательный финальный кейс.",
                price: 12900,
                level: "Middle Start",
                category: "Дизайн",
                teacherId: "teacher-demo",
                seats: 32,
                rating: 4.9,
                status: "published",
                createdAt: "2026-04-24T09:00:00.000Z",
                bonus: "Живой разбор финального кейса на потоке",
                tags: ["оплачиваемый", "портфолио", "интерактив"],
                modules: [
                    {
                        id: "design-m1",
                        title: "Модуль 1. Логика экрана",
                        goal: "Собрать понятный сценарий пользователя и убрать лишний шум.",
                        lessons: [
                            { id: "design-m1-l1", title: "Карта пользователя", duration: "45 мин", format: "воркшоп" },
                            { id: "design-m1-l2", title: "Сценарий без тупиков", duration: "50 мин", format: "разбор" },
                            { id: "design-m1-l3", title: "Каркас первого экрана", duration: "40 мин", format: "практика" },
                            { id: "design-m1-l4", title: "Ритм блоков и внимание", duration: "55 мин", format: "студия" },
                            { id: "design-m1-l5", title: "Мини-ревью модуля", duration: "35 мин", format: "разбор" }
                        ]
                    },
                    {
                        id: "design-m2",
                        title: "Модуль 2. Атмосфера и вовлечение",
                        goal: "Добавить цвет, типографику и микро-сцены так, чтобы сайт цеплял.",
                        lessons: [
                            { id: "design-m2-l1", title: "Цветовая система без скуки", duration: "50 мин", format: "лекция" },
                            { id: "design-m2-l2", title: "Контраст, акценты и воздух", duration: "45 мин", format: "разбор" },
                            { id: "design-m2-l3", title: "Типографика как характер", duration: "45 мин", format: "воркшоп" },
                            { id: "design-m2-l4", title: "Карточки, ленты и окна", duration: "50 мин", format: "практика" },
                            { id: "design-m2-l5", title: "Демо-финал по экрану", duration: "40 мин", format: "защита" }
                        ]
                    }
                ]
            },
            {
                id: "course-analytics-lab",
                title: "Analytics Lab: визуальные отчеты и понятная статистика",
                summary: "Оплачиваемый интенсив про данные, диаграммы и ясные выводы для проектов и школы.",
                description: "Учим студентов собирать сводки, объяснять цифры и строить дашборды, которыми удобно пользоваться каждый день.",
                price: 14500,
                level: "Data Track",
                category: "Аналитика",
                teacherId: "teacher-demo",
                seats: 28,
                rating: 4.8,
                status: "published",
                createdAt: "2026-04-27T09:00:00.000Z",
                bonus: "Шаблон учебного дашборда и финальный разбор отчетов",
                tags: ["оплачиваемый", "дашборды", "статистика"],
                modules: [
                    {
                        id: "analytics-m1",
                        title: "Модуль 1. Сырые данные в порядок",
                        goal: "Научиться читать таблицы и подготавливать основу для отчетов.",
                        lessons: [
                            { id: "analytics-m1-l1", title: "Как читать набор данных", duration: "45 мин", format: "лекция" },
                            { id: "analytics-m1-l2", title: "Чистка без боли", duration: "50 мин", format: "практика" },
                            { id: "analytics-m1-l3", title: "Главные метрики школы", duration: "45 мин", format: "разбор" },
                            { id: "analytics-m1-l4", title: "Сводка за 15 минут", duration: "40 мин", format: "спринт" }
                        ]
                    },
                    {
                        id: "analytics-m2",
                        title: "Модуль 2. Визуальные истории",
                        goal: "Сделать диаграммы и панели, в которые реально хочется смотреть.",
                        lessons: [
                            { id: "analytics-m2-l1", title: "Графики без визуального шума", duration: "50 мин", format: "воркшоп" },
                            { id: "analytics-m2-l2", title: "Сравнения и динамика", duration: "45 мин", format: "разбор" },
                            { id: "analytics-m2-l3", title: "Панель куратора", duration: "45 мин", format: "практика" },
                            { id: "analytics-m2-l4", title: "Сигналы риска и роста", duration: "45 мин", format: "студия" },
                            { id: "analytics-m2-l5", title: "Финальная сводка модуля", duration: "35 мин", format: "защита" }
                        ]
                    },
                    {
                        id: "analytics-m3",
                        title: "Модуль 3. Финальный отчет",
                        goal: "Защитить сильный отчет для школы или проекта.",
                        lessons: [
                            { id: "analytics-m3-l1", title: "Сценарий презентации", duration: "45 мин", format: "разбор" },
                            { id: "analytics-m3-l2", title: "Один экран, один вывод", duration: "40 мин", format: "воркшоп" },
                            { id: "analytics-m3-l3", title: "Ревью перед защитой", duration: "35 мин", format: "критика" },
                            { id: "analytics-m3-l4", title: "Публичный показ", duration: "55 мин", format: "защита" }
                        ]
                    }
                ]
            },
            {
                id: "course-speaking-lab",
                title: "Speaking Lab: выступления, которые держат внимание",
                summary: "Платный курс про выступления, питчи, голос и уверенную подачу в онлайн-школе.",
                description: "От короткой самопрезентации до защиты учебного проекта. Модули выстроены так, чтобы студент много практиковался и получал обратную связь.",
                price: 9800,
                level: "Soft Skills",
                category: "Коммуникация",
                teacherId: "teacher-demo",
                seats: 24,
                rating: 4.7,
                status: "published",
                createdAt: "2026-04-30T09:00:00.000Z",
                bonus: "Закрытый созвон с персональным фидбеком",
                tags: ["оплачиваемый", "питч", "софт-скиллы"],
                modules: [
                    {
                        id: "speak-m1",
                        title: "Модуль 1. Голос и структура",
                        goal: "Перестать мяться и научиться вести мысль уверенно.",
                        lessons: [
                            { id: "speak-m1-l1", title: "Короткий питч без воды", duration: "35 мин", format: "воркшоп" },
                            { id: "speak-m1-l2", title: "Голос, паузы, ритм", duration: "40 мин", format: "практика" },
                            { id: "speak-m1-l3", title: "Первые 30 секунд", duration: "30 мин", format: "разбор" },
                            { id: "speak-m1-l4", title: "Разгон уверенности", duration: "45 мин", format: "спринт" },
                            { id: "speak-m1-l5", title: "Мини-защита", duration: "30 мин", format: "защита" }
                        ]
                    },
                    {
                        id: "speak-m2",
                        title: "Модуль 2. Работа с аудиторией",
                        goal: "Научиться удерживать внимание и спокойно отвечать на вопросы.",
                        lessons: [
                            { id: "speak-m2-l1", title: "Зацепка для начала", duration: "35 мин", format: "разбор" },
                            { id: "speak-m2-l2", title: "Слайды, которые помогают", duration: "45 мин", format: "практика" },
                            { id: "speak-m2-l3", title: "Ответы без паники", duration: "40 мин", format: "тренажер" },
                            { id: "speak-m2-l4", title: "Публичная репетиция", duration: "45 мин", format: "созвон" }
                        ]
                    }
                ]
            }
        ],
        campaigns: [
            {
                id: "campaign-wave15",
                title: "Майская волна",
                code: "WAVE15",
                description: "Скидка для новых студентов на самые активные оплачиваемые треки.",
                discountPercent: 15,
                targetCourseIds: ["course-design-lab", "course-analytics-lab"],
                expiresAt: "2026-05-28T23:59:59.000Z",
                createdBy: "teacher-demo",
                createdAt: "2026-05-02T09:00:00.000Z",
                active: true
            },
            {
                id: "campaign-faststart",
                title: "Быстрый старт",
                code: "START8",
                description: "Мягкая скидка на курс по выступлениям для тех, кто хочет быстрее раскрыться в группе.",
                discountPercent: 8,
                targetCourseIds: ["course-speaking-lab"],
                expiresAt: "2026-05-31T23:59:59.000Z",
                createdBy: "teacher-demo",
                createdAt: "2026-05-05T10:00:00.000Z",
                active: true
            }
        ],
        raffles: [
            {
                id: "raffle-spring",
                title: "Колесо Inter School",
                description: "Раз в поток студент может крутить колесо и получить приятный бонус: XP, скидку, консультацию или пополнение учебного счета.",
                active: true,
                prizes: [
                    { kind: "wallet", value: 1500, label: "1 500 ₸ на учебный счет" },
                    { kind: "wallet", value: 800, label: "800 ₸ на учебный счет" },
                    { kind: "xp", value: 900, label: "900 XP" },
                    { kind: "coupon", value: 12, label: "Персональная скидка 12%" },
                    { kind: "coupon", value: 20, label: "Персональная скидка 20%" },
                    { kind: "perk", value: "mentor", label: "Личный 20-минутный разбор" }
                ]
            }
        ],
        posts: [
            {
                id: "post-announcement",
                userId: "teacher-demo",
                type: "announcement",
                title: "Открыт набор в новые оплачиваемые курсы",
                text: "Добавили три платных трека с модулями, живыми разборами и красивой статистикой. Внутри теперь можно смотреть прогресс по урокам, покупать курсы и участвовать в розыгрышах.",
                createdAt: "2026-05-08T08:30:00.000Z",
                likes: ["student-demo", "student-timur"]
            },
            {
                id: "post-student-win",
                userId: "student-demo",
                type: "progress",
                title: "Почти закрыла второй модуль",
                text: "Сегодня добила еще один урок по дизайну. Очень зашел формат, где можно прямо внутри карточки курса отмечать уроки и видеть, как растет общий процент.",
                createdAt: "2026-05-09T17:10:00.000Z",
                likes: ["teacher-demo", "student-nika"]
            },
            {
                id: "post-idea",
                userId: "student-timur",
                type: "idea",
                title: "Хочу еще больше мини-игр в аналитике",
                text: "Было бы круто добавить еженедельную охоту за аномалиями: кто быстрее найдет проблему в данных и объяснит ее на одном экране.",
                createdAt: "2026-05-09T10:50:00.000Z",
                likes: ["teacher-demo"]
            }
        ],
        polls: [
            {
                id: "poll-reward",
                question: "Какой розыгрыш следующей недели вам интереснее?",
                options: [
                    { id: "poll-reward-1", label: "Скидка на курс", votes: ["student-demo", "student-timur"] },
                    { id: "poll-reward-2", label: "Живой разбор с преподавателем", votes: ["student-nika"] },
                    { id: "poll-reward-3", label: "Пополнение учебного счета", votes: [] }
                ]
            }
        ],
        events: [
            {
                id: "event-1",
                title: "Открытая мастерская по экранам",
                timeLabel: "12 мая · 19:00",
                note: "В прямом эфире пересобираем первый экран курса и обсуждаем, где добавить больше интерактива."
            },
            {
                id: "event-2",
                title: "Разбор финальных отчетов",
                timeLabel: "14 мая · 18:30",
                note: "Показываем сильные аналитические панели и обсуждаем, что преподавателю видно по цифрам."
            },
            {
                id: "event-3",
                title: "Ночной спринт с призами",
                timeLabel: "16 мая · 21:00",
                note: "Серия быстрых задач по урокам, где можно забрать бонусы и усилить рейтинг."
            }
        ],
        supportOffers: [
            {
                id: "support-questions",
                title: "Клуб вопросов",
                meta: "Каждый будний день",
                description: "Открытое окно с преподавателем для коротких вопросов по урокам, проектам и темпу обучения.",
                role: "all"
            },
            {
                id: "support-focus",
                title: "Тихая комната фокуса",
                meta: "25-минутные сессии",
                description: "Совместная учебная сессия с таймером, музыкальным фоном и легкой соревновательностью по прогрессу.",
                role: "student"
            },
            {
                id: "support-lab",
                title: "Преподавательская лаборатория",
                meta: "Для управления курсами",
                description: "Отдельная зона, где можно быстро собрать новый платный курс, акцию или оповещение для студентов.",
                role: "teacher"
            }
        ],
        activity: [
            {
                id: "activity-1",
                text: "В школе открыт новый поток и обновлено название на Inter School.",
                tag: "Школа",
                createdAt: "2026-05-08T07:30:00.000Z"
            },
            {
                id: "activity-2",
                text: "Курс Design Lab купили еще 2 студента за неделю.",
                tag: "Продажи",
                createdAt: "2026-05-09T09:10:00.000Z"
            },
            {
                id: "activity-3",
                text: "Запущено колесо розыгрыша для студентов текущего потока.",
                tag: "Интерактив",
                createdAt: "2026-05-09T10:00:00.000Z"
            }
        ]
    };

    function clone(value) {
        return JSON.parse(JSON.stringify(value));
    }

    function generateId(prefix) {
        return `${prefix}-${Math.random().toString(36).slice(2, 8)}${Date.now().toString(36).slice(-4)}`;
    }

    function nowIso() {
        return new Date().toISOString();
    }

    function readJson(key, fallback) {
        try {
            const value = JSON.parse(localStorage.getItem(key));
            return value ?? fallback;
        } catch (error) {
            return fallback;
        }
    }

    function writeJson(key, value) {
        localStorage.setItem(key, JSON.stringify(value));
    }

    function getDatabase() {
        const raw = readJson(STORAGE_KEYS.db, null);

        if (!raw || !Array.isArray(raw.users) || !Array.isArray(raw.courses)) {
            const seeded = clone(DEFAULT_DB);
            writeJson(STORAGE_KEYS.db, seeded);
            return seeded;
        }

        return hydrateDatabase(raw);
    }

    function hydrateDatabase(db) {
        const copy = clone(db);
        copy.school = copy.school || clone(DEFAULT_DB.school);
        copy.users = Array.isArray(copy.users) ? copy.users.map(normalizeUser) : [];
        copy.courses = Array.isArray(copy.courses) ? copy.courses.map(normalizeCourse) : [];
        copy.campaigns = Array.isArray(copy.campaigns) ? copy.campaigns : [];
        copy.raffles = Array.isArray(copy.raffles) ? copy.raffles : [];
        copy.posts = Array.isArray(copy.posts) ? copy.posts : [];
        copy.polls = Array.isArray(copy.polls) ? copy.polls : [];
        copy.events = Array.isArray(copy.events) ? copy.events : [];
        copy.supportOffers = Array.isArray(copy.supportOffers) ? copy.supportOffers : [];
        copy.activity = Array.isArray(copy.activity) ? copy.activity : [];
        return copy;
    }

    function normalizeUser(user) {
        return {
            id: user.id || generateId("user"),
            role: user.role === "teacher" ? "teacher" : "student",
            name: user.name || "Без имени",
            email: String(user.email || "").toLowerCase(),
            password: user.password || "",
            city: user.city || "Онлайн",
            headline: user.headline || "",
            bio: user.bio || "",
            createdAt: user.createdAt || nowIso(),
            managedCourseIds: Array.isArray(user.managedCourseIds) ? user.managedCourseIds : [],
            wallet: Number(user.wallet || 0),
            xp: Number(user.xp || 0),
            streak: Number(user.streak || 0),
            purchases: Array.isArray(user.purchases) ? user.purchases : [],
            progress: user.progress && typeof user.progress === "object" ? user.progress : {},
            inventoryCoupons: Array.isArray(user.inventoryCoupons) ? user.inventoryCoupons : [],
            raffleClaims: Array.isArray(user.raffleClaims) ? user.raffleClaims : [],
            likedPostIds: Array.isArray(user.likedPostIds) ? user.likedPostIds : []
        };
    }

    function normalizeCourse(course) {
        return {
            id: course.id || generateId("course"),
            title: course.title || "Новый курс",
            summary: course.summary || "",
            description: course.description || "",
            price: Number(course.price || 0),
            level: course.level || "",
            category: course.category || "",
            teacherId: course.teacherId || "",
            seats: Number(course.seats || 0),
            rating: Number(course.rating || 0),
            status: course.status || "published",
            createdAt: course.createdAt || nowIso(),
            bonus: course.bonus || "",
            tags: Array.isArray(course.tags) ? course.tags : [],
            modules: Array.isArray(course.modules) ? course.modules.map((module, index) => ({
                id: module.id || generateId(`module-${index + 1}`),
                title: module.title || `Модуль ${index + 1}`,
                goal: module.goal || "",
                lessons: Array.isArray(module.lessons) ? module.lessons.map((lesson, lessonIndex) => ({
                    id: lesson.id || generateId(`lesson-${lessonIndex + 1}`),
                    title: lesson.title || `Урок ${lessonIndex + 1}`,
                    duration: lesson.duration || "45 мин",
                    format: lesson.format || "практика"
                })) : []
            })) : []
        };
    }

    function saveDatabase(db) {
        writeJson(STORAGE_KEYS.db, hydrateDatabase(db));
    }

    function updateDatabase(mutator) {
        const db = getDatabase();
        const result = mutator(db);
        saveDatabase(db);
        return result;
    }

    function getSessionUserId() {
        return localStorage.getItem(STORAGE_KEYS.session) || "";
    }

    function setSessionUser(userId) {
        localStorage.setItem(STORAGE_KEYS.session, userId);
    }

    function logout() {
        localStorage.removeItem(STORAGE_KEYS.session);
    }

    function getCurrentUser() {
        const db = getDatabase();
        const userId = getSessionUserId();
        return db.users.find((user) => user.id === userId) || null;
    }

    function registerUser(payload) {
        const name = String(payload.name || "").trim();
        const email = String(payload.email || "").trim().toLowerCase();
        const password = String(payload.password || "");
        const role = payload.role === "teacher" ? "teacher" : "student";

        if (!name || !email || !password) {
            return { ok: false, message: "Заполните имя, email и пароль." };
        }

        if (!email.includes("@")) {
            return { ok: false, message: "Введите корректный email." };
        }

        if (password.length < 5) {
            return { ok: false, message: "Пароль должен быть не короче 5 символов." };
        }

        return updateDatabase((db) => {
            const exists = db.users.some((user) => user.email === email);

            if (exists) {
                return { ok: false, message: "Пользователь с таким email уже существует." };
            }

            const newUser = normalizeUser({
                id: generateId(role),
                role,
                name,
                email,
                password,
                city: "Онлайн",
                headline: role === "teacher" ? "Новый преподаватель Inter School" : "Новый студент Inter School",
                bio: role === "teacher"
                    ? "Собираю новый платный курс и хочу вовлечь студентов через живой формат, акции и статистику."
                    : "Готов учиться в интерактивной школе, покупать курсы и двигаться по модулям без скуки.",
                wallet: role === "student" ? 22000 : 0,
                xp: role === "student" ? 120 : 0,
                streak: role === "student" ? 1 : 0
            });

            db.users.unshift(newUser);
            addActivity(db, `${newUser.name} зарегистрировался в роли ${getRoleLabel(newUser.role).toLowerCase()}.`, "Новый профиль");
            setSessionUser(newUser.id);

            return { ok: true, user: newUser };
        });
    }

    function loginUser(payload) {
        const email = String(payload.email || "").trim().toLowerCase();
        const password = String(payload.password || "");

        if (!email || !password) {
            return { ok: false, message: "Введите email и пароль." };
        }

        const db = getDatabase();
        const user = db.users.find((item) => item.email === email && item.password === password);

        if (!user) {
            return { ok: false, message: "Неверный email или пароль." };
        }

        setSessionUser(user.id);
        return { ok: true, user };
    }

    function loginAsDemo(role) {
        const db = getDatabase();
        const user = db.users.find((item) => item.role === role && (role === "teacher" ? item.id === "teacher-demo" : item.id === "student-demo"));

        if (!user) {
            return { ok: false, message: "Демо-аккаунт не найден." };
        }

        setSessionUser(user.id);
        return { ok: true, user };
    }

    function getRoleLabel(role) {
        return role === "teacher" ? "Преподаватель" : "Студент";
    }

    function formatMoney(value) {
        return `${Number(value || 0).toLocaleString("ru-RU")} ₸`;
    }

    function formatDate(value, options) {
        if (!value) {
            return "сейчас";
        }

        return new Intl.DateTimeFormat("ru-RU", options || {
            day: "numeric",
            month: "long"
        }).format(new Date(value));
    }

    function formatDateTime(value) {
        if (!value) {
            return "только что";
        }

        return new Intl.DateTimeFormat("ru-RU", {
            day: "numeric",
            month: "short",
            hour: "2-digit",
            minute: "2-digit"
        }).format(new Date(value));
    }

    function resolveUser(db, userId) {
        return db.users.find((user) => user.id === userId) || null;
    }

    function resolveCourse(db, courseId) {
        return db.courses.find((course) => course.id === courseId) || null;
    }

    function resolveTeacherName(db, teacherId) {
        const teacher = resolveUser(db, teacherId);
        return teacher ? teacher.name : "Команда Inter School";
    }

    function flattenLessons(course) {
        return course.modules.flatMap((module) =>
            module.lessons.map((lesson) => ({
                ...lesson,
                moduleId: module.id,
                moduleTitle: module.title
            }))
        );
    }

    function getEnrollmentCount(db, courseId) {
        return db.users.filter((user) =>
            user.role === "student" && user.purchases.some((purchase) => purchase.courseId === courseId)
        ).length;
    }

    function getCourseRevenue(db, courseId) {
        return db.users.reduce((sum, user) => {
            if (user.role !== "student") {
                return sum;
            }

            return sum + user.purchases
                .filter((purchase) => purchase.courseId === courseId)
                .reduce((innerSum, purchase) => innerSum + Number(purchase.pricePaid || 0), 0);
        }, 0);
    }

    function getStudentProgress(user, course) {
        const progress = user.progress[course.id] || {
            completedLessonIds: [],
            notes: "",
            lastViewedAt: "",
            completionBonusClaimed: false
        };
        const allLessons = flattenLessons(course);
        const completedSet = new Set(progress.completedLessonIds || []);
        const completedCount = allLessons.filter((lesson) => completedSet.has(lesson.id)).length;
        const percent = allLessons.length ? Math.round((completedCount / allLessons.length) * 100) : 0;
        const moduleCount = course.modules.length;
        const completedModules = course.modules.filter((module) =>
            module.lessons.every((lesson) => completedSet.has(lesson.id))
        ).length;

        return {
            ...progress,
            completedLessonIds: [...completedSet],
            completedCount,
            totalLessons: allLessons.length,
            percent,
            completedModules,
            totalModules: moduleCount
        };
    }

    function isStudentEnrolled(user, courseId) {
        return user.role === "student" && user.purchases.some((purchase) => purchase.courseId === courseId);
    }

    function isTeacherOwner(user, course) {
        return user.role === "teacher" && course.teacherId === user.id;
    }

    function isCampaignActive(campaign) {
        return Boolean(campaign.active) && new Date(campaign.expiresAt).getTime() >= Date.now();
    }

    function getActiveCampaigns(db) {
        return db.campaigns.filter(isCampaignActive);
    }

    function resolveCoupon(db, user, course, couponCode) {
        if (!couponCode) {
            return null;
        }

        const normalized = String(couponCode).trim().toUpperCase();

        const personal = (user.inventoryCoupons || []).find((coupon) =>
            coupon.rewardType !== "perk" &&
            coupon.code.toUpperCase() === normalized &&
            new Date(coupon.expiresAt).getTime() >= Date.now() &&
            (!Array.isArray(coupon.targetCourseIds) || coupon.targetCourseIds.length === 0 || coupon.targetCourseIds.includes(course.id))
        );

        if (personal) {
            return {
                type: "personal",
                code: personal.code,
                discountPercent: Number(personal.discountPercent || 0),
                title: personal.title,
                couponId: personal.id
            };
        }

        const campaign = getActiveCampaigns(db).find((item) =>
            String(item.code).toUpperCase() === normalized &&
            (!Array.isArray(item.targetCourseIds) || item.targetCourseIds.includes(course.id))
        );

        if (!campaign) {
            return null;
        }

        return {
            type: "campaign",
            code: campaign.code,
            discountPercent: Number(campaign.discountPercent || 0),
            title: campaign.title,
            couponId: campaign.id
        };
    }

    function addActivity(db, text, tag) {
        db.activity.unshift({
            id: generateId("activity"),
            text,
            tag: tag || "Событие",
            createdAt: nowIso()
        });
        db.activity = db.activity.slice(0, 18);
    }

    function purchaseCourse(userId, courseId, couponCode) {
        return updateDatabase((db) => {
            const user = resolveUser(db, userId);
            const course = resolveCourse(db, courseId);

            if (!user || !course) {
                return { ok: false, message: "Курс или пользователь не найден." };
            }

            if (user.role !== "student") {
                return { ok: false, message: "Покупать курсы могут только студенты." };
            }

            if (isStudentEnrolled(user, courseId)) {
                return { ok: false, message: "Курс уже куплен и доступен в вашем кабинете." };
            }

            const coupon = resolveCoupon(db, user, course, couponCode);

            if (couponCode && !coupon) {
                return { ok: false, message: "Промокод не найден или не подходит для этого курса." };
            }

            const discountPercent = coupon ? coupon.discountPercent : 0;
            const finalPrice = Math.max(0, Math.round(course.price * (100 - discountPercent) / 100));

            if (user.wallet < finalPrice) {
                return {
                    ok: false,
                    message: `На счете недостаточно средств. Нужно еще ${formatMoney(finalPrice - user.wallet)}.`
                };
            }

            user.wallet -= finalPrice;
            user.xp += 120;
            user.streak = Math.max(1, user.streak || 0);
            user.purchases.push({
                courseId,
                basePrice: course.price,
                pricePaid: finalPrice,
                codeUsed: coupon ? coupon.code : null,
                purchasedAt: nowIso()
            });
            user.progress[courseId] = user.progress[courseId] || {
                completedLessonIds: [],
                notes: "",
                lastViewedAt: nowIso(),
                completionBonusClaimed: false
            };

            if (coupon && coupon.type === "personal") {
                user.inventoryCoupons = user.inventoryCoupons.filter((item) => item.id !== coupon.couponId);
            }

            addActivity(db, `${user.name} купил(а) курс «${course.title}».`, "Продажи");

            return {
                ok: true,
                message: coupon
                    ? `Курс куплен со скидкой ${coupon.discountPercent}% по коду ${coupon.code}.`
                    : "Курс успешно куплен.",
                courseId
            };
        });
    }

    function topUpWallet(userId, amount) {
        return updateDatabase((db) => {
            const user = resolveUser(db, userId);
            const value = Number(amount || 0);

            if (!user || user.role !== "student") {
                return { ok: false, message: "Пополнение доступно только студенту." };
            }

            if (!Number.isFinite(value) || value <= 0) {
                return { ok: false, message: "Введите корректную сумму пополнения." };
            }

            user.wallet += value;
            addActivity(db, `${user.name} пополнил(а) учебный счет на ${formatMoney(value)}.`, "Счет");

            return { ok: true, message: `Счет пополнен на ${formatMoney(value)}.` };
        });
    }

    function toggleLessonCompletion(userId, courseId, lessonId) {
        return updateDatabase((db) => {
            const user = resolveUser(db, userId);
            const course = resolveCourse(db, courseId);

            if (!user || !course || user.role !== "student") {
                return { ok: false, message: "Недостаточно прав для изменения урока." };
            }

            if (!isStudentEnrolled(user, courseId)) {
                return { ok: false, message: "Сначала купите курс, чтобы отмечать уроки." };
            }

            const lessons = flattenLessons(course);
            const lesson = lessons.find((item) => item.id === lessonId);

            if (!lesson) {
                return { ok: false, message: "Урок не найден." };
            }

            const currentProgress = getStudentProgress(user, course);
            const completedSet = new Set(currentProgress.completedLessonIds);
            const wasComplete = completedSet.has(lessonId);

            if (wasComplete) {
                completedSet.delete(lessonId);
                user.xp = Math.max(0, user.xp - XP_PER_LESSON);
            } else {
                completedSet.add(lessonId);
                user.xp += XP_PER_LESSON;
            }

            const updated = {
                ...currentProgress,
                completedLessonIds: [...completedSet],
                lastViewedAt: nowIso(),
                completionBonusClaimed: currentProgress.completionBonusClaimed
            };

            const newPercent = lessons.length ? Math.round((updated.completedLessonIds.length / lessons.length) * 100) : 0;

            if (newPercent === 100 && !updated.completionBonusClaimed) {
                user.wallet += COURSE_COMPLETION_BONUS;
                updated.completionBonusClaimed = true;
                addActivity(db, `${user.name} полностью закрыл(а) курс «${course.title}» и получил(а) бонус ${formatMoney(COURSE_COMPLETION_BONUS)}.`, "Финиш");
            }

            if (newPercent < 100) {
                updated.completionBonusClaimed = false;
            }

            user.progress[courseId] = updated;
            addActivity(
                db,
                wasComplete
                    ? `${user.name} снял(а) отметку с урока «${lesson.title}».`
                    : `${user.name} завершил(а) урок «${lesson.title}».`,
                "Прогресс"
            );

            return { ok: true, message: wasComplete ? "Отметка снята." : "Урок отмечен как завершенный." };
        });
    }

    function createCourse(userId, payload) {
        return updateDatabase((db) => {
            const user = resolveUser(db, userId);

            if (!user || user.role !== "teacher") {
                return { ok: false, message: "Только преподаватель может создавать курсы." };
            }

            const title = String(payload.title || "").trim();
            const summary = String(payload.summary || "").trim();
            const description = String(payload.description || "").trim();
            const category = String(payload.category || "").trim();
            const level = String(payload.level || "").trim();
            const price = Number(payload.price || 0);
            const seats = Number(payload.seats || 0);
            const modules = Array.isArray(payload.modules) ? payload.modules : [];

            if (!title || !summary || !description || !category || !level) {
                return { ok: false, message: "Заполните название, описание, категорию и уровень курса." };
            }

            if (!Number.isFinite(price) || price <= 0) {
                return { ok: false, message: "Укажите стоимость курса больше нуля." };
            }

            if (!modules.length) {
                return { ok: false, message: "Добавьте хотя бы один модуль." };
            }

            const normalizedModules = modules
                .map((module, index) => {
                    const moduleTitle = String(module.title || "").trim();
                    const moduleGoal = String(module.goal || "").trim();
                    const lessons = Array.isArray(module.lessons)
                        ? module.lessons
                            .map((lesson) => String(lesson || "").trim())
                            .filter(Boolean)
                        : [];

                    if (!moduleTitle || lessons.length === 0) {
                        return null;
                    }

                    return {
                        id: generateId(`module-${index + 1}`),
                        title: moduleTitle,
                        goal: moduleGoal,
                        lessons: lessons.map((lessonTitle, lessonIndex) => ({
                            id: generateId(`lesson-${lessonIndex + 1}`),
                            title: lessonTitle,
                            duration: "45 мин",
                            format: lessonIndex % 2 === 0 ? "практика" : "разбор"
                        }))
                    };
                })
                .filter(Boolean);

            if (!normalizedModules.length) {
                return { ok: false, message: "У каждого модуля должно быть название и хотя бы один урок." };
            }

            const course = normalizeCourse({
                id: generateId("course"),
                title,
                summary,
                description,
                price,
                level,
                category,
                teacherId: user.id,
                seats: seats > 0 ? seats : 25,
                rating: 4.9,
                status: "published",
                bonus: "Новый курс опубликован в Inter School",
                tags: ["оплачиваемый", "новинка", category.toLowerCase()],
                modules: normalizedModules
            });

            db.courses.unshift(course);

            if (!user.managedCourseIds.includes(course.id)) {
                user.managedCourseIds.unshift(course.id);
            }

            addActivity(db, `${user.name} запустил(а) новый курс «${course.title}».`, "Новый курс");

            return { ok: true, message: "Курс опубликован.", courseId: course.id };
        });
    }

    function createCampaign(userId, payload) {
        return updateDatabase((db) => {
            const user = resolveUser(db, userId);

            if (!user || user.role !== "teacher") {
                return { ok: false, message: "Создавать акции может только преподаватель." };
            }

            const title = String(payload.title || "").trim();
            const code = String(payload.code || "").trim().toUpperCase();
            const description = String(payload.description || "").trim();
            const discountPercent = Number(payload.discountPercent || 0);
            const targetCourseIds = Array.isArray(payload.targetCourseIds) ? payload.targetCourseIds.filter(Boolean) : [];

            if (!title || !code || !description) {
                return { ok: false, message: "Заполните название, код и описание акции." };
            }

            if (!Number.isFinite(discountPercent) || discountPercent < 5 || discountPercent > 70) {
                return { ok: false, message: "Скидка должна быть в диапазоне от 5% до 70%." };
            }

            const duplicated = db.campaigns.some((campaign) => campaign.code.toUpperCase() === code);

            if (duplicated) {
                return { ok: false, message: "Промокод уже существует." };
            }

            const eligibleCourses = db.courses.filter((course) =>
                course.teacherId === user.id && (targetCourseIds.length === 0 || targetCourseIds.includes(course.id))
            );

            if (!eligibleCourses.length) {
                return { ok: false, message: "Выберите хотя бы один курс преподавателя для акции." };
            }

            db.campaigns.unshift({
                id: generateId("campaign"),
                title,
                code,
                description,
                discountPercent,
                targetCourseIds: eligibleCourses.map((course) => course.id),
                expiresAt: new Date(Date.now() + 1000 * 60 * 60 * 24 * 21).toISOString(),
                createdBy: user.id,
                createdAt: nowIso(),
                active: true
            });

            addActivity(db, `${user.name} запустил(а) акцию ${code} со скидкой ${discountPercent}%.`, "Акция");

            return { ok: true, message: "Акция опубликована." };
        });
    }

    function createPost(userId, payload) {
        return updateDatabase((db) => {
            const user = resolveUser(db, userId);

            if (!user) {
                return { ok: false, message: "Пользователь не найден." };
            }

            const title = String(payload.title || "").trim();
            const text = String(payload.text || "").trim();
            const type = ["announcement", "progress", "idea", "question"].includes(payload.type) ? payload.type : "progress";

            if (!title || !text) {
                return { ok: false, message: "Заполните заголовок и текст поста." };
            }

            db.posts.unshift({
                id: generateId("post"),
                userId: user.id,
                type,
                title,
                text,
                createdAt: nowIso(),
                likes: []
            });

            addActivity(db, `${user.name} опубликовал(а) новый пост «${title}».`, "Сообщество");

            return { ok: true, message: "Пост опубликован." };
        });
    }

    function togglePostLike(userId, postId) {
        return updateDatabase((db) => {
            const user = resolveUser(db, userId);
            const post = db.posts.find((item) => item.id === postId);

            if (!user || !post) {
                return { ok: false, message: "Пост не найден." };
            }

            const liked = post.likes.includes(user.id);
            post.likes = liked
                ? post.likes.filter((id) => id !== user.id)
                : [...post.likes, user.id];

            user.likedPostIds = liked
                ? user.likedPostIds.filter((id) => id !== postId)
                : [...user.likedPostIds, postId];

            return { ok: true };
        });
    }

    function votePoll(userId, pollId, optionId) {
        return updateDatabase((db) => {
            const user = resolveUser(db, userId);
            const poll = db.polls.find((item) => item.id === pollId);

            if (!user || !poll) {
                return { ok: false, message: "Опрос не найден." };
            }

            poll.options.forEach((option) => {
                option.votes = option.votes.filter((voteUserId) => voteUserId !== user.id);
            });

            const option = poll.options.find((item) => item.id === optionId);

            if (!option) {
                return { ok: false, message: "Вариант опроса не найден." };
            }

            option.votes.push(user.id);
            addActivity(db, `${user.name} проголосовал(а) в опросе сообщества.`, "Опрос");

            return { ok: true, message: "Голос учтен." };
        });
    }

    function claimRaffle(userId, raffleId) {
        return updateDatabase((db) => {
            const user = resolveUser(db, userId);
            const raffle = db.raffles.find((item) => item.id === raffleId && item.active);

            if (!user || user.role !== "student") {
                return { ok: false, message: "Розыгрыш доступен только студенту." };
            }

            if (!raffle) {
                return { ok: false, message: "Розыгрыш не найден." };
            }

            const alreadyClaimed = user.raffleClaims.some((claim) => claim.raffleId === raffleId);

            if (alreadyClaimed) {
                return { ok: false, message: "Вы уже участвовали в этом розыгрыше." };
            }

            const prize = raffle.prizes[Math.floor(Math.random() * raffle.prizes.length)];

            if (prize.kind === "wallet") {
                user.wallet += Number(prize.value || 0);
            }

            if (prize.kind === "xp") {
                user.xp += Number(prize.value || 0);
            }

            if (prize.kind === "coupon") {
                user.inventoryCoupons.push({
                    id: generateId("coupon"),
                    title: `Подарочная скидка ${prize.value}%`,
                    code: `SPIN${String(Math.floor(Math.random() * 9000) + 1000)}`,
                    discountPercent: Number(prize.value || 0),
                    expiresAt: new Date(Date.now() + 1000 * 60 * 60 * 24 * 14).toISOString(),
                    targetCourseIds: db.courses.map((course) => course.id)
                });
            }

            if (prize.kind === "perk") {
                user.inventoryCoupons.push({
                    id: generateId("coupon"),
                    title: "Личный разбор на 20 минут",
                    code: `MENTOR${String(Math.floor(Math.random() * 900) + 100)}`,
                    discountPercent: 0,
                    rewardType: "perk",
                    expiresAt: new Date(Date.now() + 1000 * 60 * 60 * 24 * 10).toISOString(),
                    targetCourseIds: []
                });
            }

            user.raffleClaims.push({
                raffleId,
                prizeLabel: prize.label,
                claimedAt: nowIso()
            });

            addActivity(db, `${user.name} выиграл(а) в розыгрыше: ${prize.label}.`, "Розыгрыш");

            return {
                ok: true,
                message: `Поздравляем! Ваш приз: ${prize.label}.`,
                prize
            };
        });
    }

    function getSchoolStats(db) {
        const students = db.users.filter((user) => user.role === "student");
        const teachers = db.users.filter((user) => user.role === "teacher");
        const totalRevenue = students.reduce((sum, student) =>
            sum + student.purchases.reduce((inner, purchase) => inner + Number(purchase.pricePaid || 0), 0), 0);
        const totalLessons = db.courses.reduce((sum, course) => sum + flattenLessons(course).length, 0);
        const totalModules = db.courses.reduce((sum, course) => sum + course.modules.length, 0);
        const totalEnrollments = students.reduce((sum, student) => sum + student.purchases.length, 0);
        const completionValues = students.flatMap((student) =>
            student.purchases.map((purchase) => {
                const course = resolveCourse(db, purchase.courseId);
                return course ? getStudentProgress(student, course).percent : 0;
            })
        );
        const averageCompletion = completionValues.length
            ? Math.round(completionValues.reduce((sum, value) => sum + value, 0) / completionValues.length)
            : 0;

        return {
            studentCount: students.length,
            teacherCount: teachers.length,
            courseCount: db.courses.length,
            totalRevenue,
            totalLessons,
            totalModules,
            totalEnrollments,
            averageCompletion
        };
    }

    function getLeaderboard(db) {
        return db.users
            .filter((user) => user.role === "student")
            .sort((left, right) => right.xp - left.xp)
            .slice(0, 6);
    }

    window.InterSchoolApp = {
        STORAGE_KEYS,
        SCHOOL_NAME,
        getDatabase,
        saveDatabase,
        updateDatabase,
        getCurrentUser,
        getSessionUserId,
        registerUser,
        loginUser,
        loginAsDemo,
        logout,
        getRoleLabel,
        formatMoney,
        formatDate,
        formatDateTime,
        resolveUser,
        resolveCourse,
        resolveTeacherName,
        flattenLessons,
        getEnrollmentCount,
        getCourseRevenue,
        getStudentProgress,
        isStudentEnrolled,
        isTeacherOwner,
        getActiveCampaigns,
        resolveCoupon,
        purchaseCourse,
        topUpWallet,
        toggleLessonCompletion,
        createCourse,
        createCampaign,
        createPost,
        togglePostLike,
        votePoll,
        claimRaffle,
        getSchoolStats,
        getLeaderboard
    };
})();
