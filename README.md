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

- **Frontend:** React 19, TypeScript, Vite, Tailwind CSS v4, Tailwind Variants, React Window, Lucide React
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

- **`src/app/`** — ініціалізація застосунку: `App.tsx`, глобальні стилі (`index.css`, `App.css`), лейаути (`Header`, `MainLayout`), роутинг (`router`, `ProtectedRoute`, `PublicRoute`) та збірка Redux store (`store.ts`).
- **`src/pages/`** — сторінки-слайси з Public API (`home`, `login`, `dashboard`, `courses-search`, `course-details`, `edit-profile`, `assignments`, `schedule`).
- **`src/features/`** — інтерактивні бізнес-фічі з Public API (`auth`, `edit-profile`, `focus-timer`, `theme-switch`, `course-review`, `course-search`, `study-reminder`, `study-logs`).
- **`src/entities/`** — бізнес-сутності з `api/`, `lib/`, `model/`, `ui/` та `index.ts` (`course`, `user`, `assignment`, `homework`, `lesson`).
- **`src/shared/`** — перевикористовуваний інфраструктурний код: Axios-клієнт (`api/client.ts`), моки даних (`api/mocks/`), асети, типізовані Redux-хуки (`model/redux.ts`) та базовий UI (`ui/Section.tsx`).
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

### Домашня робота за 17.12.2026 (`hw-17-12-2026`): Оптимізація продуктивності React-проєкту

- **Code Splitting (`React.lazy` + `Suspense`)**: переведено на ліниве завантаження другорядні сторінки `EditProfilePage`, `CourseDetailsPage`, `AssignmentsPage`, `SchedulePage` (на додачу до `DashboardPage`), головний `MainLayout`, `HomePage` і `LoginPage` залишено на статичному імпорті, а в `MainLayout` додано індикатор завантаження зі спінером (`PageLoader`). Головний JS-бандл зменшився з **760.11 kB** (gzip 241.46 kB) до **381.08 kB** (gzip 118.40 kB).
- **Мемоїзація (`useMemo`, `React.memo`, `useCallback`, `createSelector`)**:
  - `createSelector` для `selectFilteredCourses` у `entities/course/model/selectors.ts`, `useMemo` для фільтрації та підрахунку прогресу в `AssignmentsPage` і `SchedulePage`, винесено константу `PREVIEW_LESSONS` у `DashboardPage`.
  - `React.memo` для повторюваних карток (`CourseCard`, `HomeworkCard`, `AssignmentCard`, `LessonCard`) та віджетів (`FocusTimer`, `StudyReminder`).
  - `useCallback` для обробників (`handleSelectCourse`, `handleTurnInHomework`, `handleSelectAssignment`) і усунуто інлайн-стрілки в JSX, щоб не ламати мемоїзацію.
- **Коментар (що оптимізували, чому та що свідомо не мемоїзували)**:
  Було оптимізовано завантаження другорядних маршрутів через `React.lazy`, оскільки `EditProfilePage` (із `react-select`, `react-hook-form`, `zod`) та сторінки деталей/розкладу/завдань не потрібні на першому екрані та суттєво збільшували стартовий бандл. Також мемоїзовано списки карток, віджети `FocusTimer`/`StudyReminder` і фільтрацію масивів, бо при зміні непов'язаного стейту на `DashboardPage` (наприклад, статусу Онлайн/Офлайн чи пошуку) або виборі завдання на `AssignmentsPage` усі ці компоненти раніше зайво перерендерювалися. Свідомо **не мемоїзували** простий контейнер `Section` (він завжди отримує новий `children` і має мінімальну вартість рендеру) та елементарну арифметику на кшталт `totalCount = homeworkList.length + assignments.length`, де накладні витрати `useMemo` перевищують саме обчислення.

### Підтвердження виконання (Скріншоти «До / Після»):

#### 1. React DevTools Profiler (Flamegraph)
- **До (`main`):**
  ![Profiler До](./images/before-profiler.png)
- **Після (`hw-17-12-2026`):**
  ![Profiler Після](./images/after-profiler.png)

#### 2. DevTools → Network (JS-чанки)
- **До (`main`):**
  ![Network До](./images/before-network.png)
- **Після (`hw-17-12-2026` — підвантаження окремого JS-чанка на вимогу):**
  ![Network Після](./images/after-network.png)