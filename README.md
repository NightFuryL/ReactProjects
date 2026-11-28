# React & TypeScript Tasks

---

## 🗺️ Зміст (головний проєкт — itstep-react-project)

- [📌 Огляд проєкту та стек](#-огляд-проєкту-та-стек)
- [🧩 Ключові модулі та функціонал](#-ключові-модулі-та-функціонал)
- [🗂️ Файлова структура та компоненти](#-файлова-структура-та-компоненти)
- [⚙️ Запуск та налаштування проєкту](#️-запуск-та-налаштування-проєкту)
- [🌿 Робота з Git та гілками](#-робота-з-git-та-гілками-як-виконується-кожна-робота)
- [🚀 Остання влита робота](#-остання-робота)

---

Репозиторій містить практичні, класні та домашні завдання з курсу ***React, TypeScript & Web Development (IT Step Academy)***.

Усі початкові завдання збережено в гілці **[`archive-branch`](https://github.com/NightFuryL/ReactProjects/tree/archive-branch)** (гілка не злита), після чого весь ключовий функціонал було централізовано, оптимізовано та об'єднано в єдиний навчальний дашборд у проєкті **[`itstep-react-project`](./itstep-react-project)**.

---

## 📌 Огляд проєкту та стек

Проєкт являє собою повноцінний інтерактивний навчальний портал студента (Educational Dashboard) з клієнтською частиною (SPA) та власним розширеним mock/dev бекендом на Node.js / Express.

### Основний технологічний стек:

- **Frontend:** React 19, TypeScript, Vite, Tailwind CSS v4, Lucide React
- **Управління станом:** Redux Toolkit, React Context API, TanStack Query (React Query)
- **Форми та валідація:** React Hook Form, Zod, React Select
- **Мережевий шар:** Axios (з автоматичними перехоплювачами / Interceptors)
- **Сповіщення:** React Hot Toast
- **Backend:** Node.js, Express 5, JSON Web Tokens (JWT), Cookie-Parser, CORS, Concurrently

---

## 🧩 Ключові модулі та функціонал

### Сюди винесено весь функціонал, реалізований протягом курсу:

- **🔐 Авторизація та робота з JWT (Access & Refresh tokens)**:
  - Повноцінна автентифікація через пару токенів: короткоживучий `accessToken` та довгоживучий `refreshToken` у безпечних `httpOnly` cookies.
  - Автоматичний механізм ротації/оновлення токена в Axios Interceptor при отриманні `401 Unauthorized` без переривання взаємодії користувача.
  - Модальне вікно входу користувача.

- **👤 Профіль студента та валідація даних**:
  - Картка студента з інформацією про групу, контакти та швидким перемикачем форми навчання (Онлайн / Офлайн).
  - Форма редагування профілю із суворою перевіркою полів схемою **Zod**, інтеграцією з **React Hook Form** та кастомним мульти-вибором навичок через **React Select**.

- **📚 Курси та прогрес навчання (Courses & CourseProgress)**:
  - Каталог курсів із живим пошуком та фільтрацією за назвою чи викладачем .
  - Асинхронне підвантаження прогресу обраного курсу із захищеного API з відображенням стану завантаження через скелетони.

- **📝 Завдання та деталі (Assignments)**:
  - Список призначених завдань з дедлайнами та статусами («Здано» / «Не здано») у вигляді карток.
  - Детальний перегляд вибраного завдання з оптимізованим рендерингом за допомогою React `Suspense` та `AssignmentDetailsSkeleton.tsx`.
  - Трекер здачі домашніх робіт з миттєвим виставленням оцінки.

- **⏱️ Віджети продуктивності та навчання**:
  - **FocusTimer** — таймер концентрації уваги (метод Pomodoro) для фокусованої роботи над кодом.
  - **StudyReminder** — нагадування та планувальник щоденних навчальних блоків.
  - **StudyLogs** — журнал активності студента та трекінг пройдених занять.
  - **CourseReview** — компонент відгуків про навчальні курси.
  - **LessonCard** — розклад лекцій із переходом за посиланням у Zoom.

---

## 🗂️ Файлова структура та компоненти

### Структура робочої директорії [`itstep-react-project`](./itstep-react-project):

- **`src/components/`** — модульні UI-компоненти:
- **`src/api/`** — екземпляр Axios, робота з заголовками Authorization, `withCredentials` та перехоплення 401 помилок.
- **`src/data/`** — джерела даних за замовчуванням.
- **`server.js`** — локальний сервер Express.

---

## ⚙️ Запуск та налаштування проєкту

Для зручності налаштовано паралельний запуск інтерфейсу та локального бекенду однією командою:

```bash
# 1. Перейдіть до папки проєкту
cd itstep-react-project

# 2. Встановіть необхідні залежності
npm install

# 3. Одночасний запуск клієнта (Vite) та сервера (Express)
npm run dev
```

> 🌐 **Локальні адреси:**
>
> - **Frontend (Vite):** `http://localhost:5173`
> - **Backend (Express API):** `http://localhost:3001`

### Додаткові скрипти:

- `npm run dev:front` — запуск виключно Vite dev-сервера
- `npm run dev:back` — запуск тільки сервера Express
- `npm run build` — TypeScript перевірка типів та збірка Vite
- `npm run lint` — перевірка коду ESLint

---

## 🌿 Робота з Git та гілками, як виконується кожна робота:

- Для кожного нового завдання (класної, практичної чи домашньої роботи) створюється окрема тематична гілка:
  - `Classwork-dd-mm-yyyy` (наприклад, `Classwork-05-11-2026`)
  - `HW-dd-mm-to-dd-mm-yyyy` (наприклад, `HW-29-10-to-06-11-2026`)
  - `practice-dd-mm-yyyy`

  _(Де `dd`, `mm` та `yyyy` — день, місяць та повний рік видачі чи виконання завдання)._

- Усі логічно завершені етапи фіксуються атомарними коммітами за конвенцією **Conventional Commits**:  
  `feat(<гілка_роботи>): add EditProfileForm with zod and react-hook-form`, `feat(<гілка_роботи>): implement jwt refresh cookie rotation in server.js`, `feat(<гілка_роботи>): add CourseProgressSkeleton for Suspense loading`, `chore(main): restructure project layout` тощо. Де замість <гілка_роботи> буде вставлено назву гілки, де була реалізована робота.
- Після перевірки та локального тестування гілка зливається в основну гілку `main` із коміт-merge`а у вигляді "Type dd.mm.yyyy", наприклад "Classwork 12.05.2026".

---

## 🚀 Остання робота

### 26 листопада 2026 — класна робота: глобальний стан Redux Toolkit та перемикання теми (ThemeContext)

Сьогоднішні зміни реалізують централізоване управління станом курсів через Redux Toolkit та підтримку світлої/темної теми через React Context API:

#### 🎨 Підтримка тем (ThemeContext та перемикач)
* Створено [ThemeContext.tsx](./itstep-react-project/src/context/ThemeContext.tsx) для збереження та перемикання поточної теми (`light` / `dark`) через `useThemeState` та `useThemeDispatch`.
* Реалізовано компонент-перемикач [ThemeSwitch.tsx](./itstep-react-project/src/components/ThemeSwitch.tsx) у шапці додатку.
* У [MainLayout.tsx](./itstep-react-project/src/layouts/MainLayout.tsx) стилі контейнера адаптовано під вибрану тему.

#### ⚡ Redux Toolkit: стан курсів та асинхронні операції
* Налаштовано централізований [store.ts](./itstep-react-project/src/store/store.ts) та типізовані хуки `useAppDispatch` і `useAppSelector` у [hooks.ts](./itstep-react-project/src/store/hooks.ts).
* Створено [coursesSlice.ts](./itstep-react-project/src/store/slices/coursesSlice.ts) зі станом списку курсів, обраного курсу, рядка пошуку та статусів завантаження.
* Додано асинхронні санки:
  - `fetchCoursesThunk` — підвантаження списку курсів з API.
  - `toggleModuleThunk` — збереження статусу модуля на бекенді.
* Реалізовано оптимістичне оновлення прогресу (`toggleModuleOptimistic`) у [CourseProgress.tsx](./itstep-react-project/src/components/CourseProgress/CourseProgress.tsx).
* Додано бейдж [ModulesLeft.tsx](./itstep-react-project/src/components/ModulesLeft.tsx) у шапку сайту для підрахунку залишкових модулів з Redux store.
* [DashboardPage.tsx](./itstep-react-project/src/pages/DashboardPage.tsx) переведено на взаємодію з Redux store (вибірка, фільтрація, зміна активного курсу), зберігши TanStack Query для завдань.

### Підтвердження виконання (Скріншоти та результати тестування) для домашньої чи практичної роботи:

![Немає фото](images/1.png)
>
![Немає фото](images/2.png)
>
![Немає фото](images/3.png)
>