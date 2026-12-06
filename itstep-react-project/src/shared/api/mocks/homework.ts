export interface HomeworkItem {
  id: number;
  title: string;
  course: string;
  isCompleted: boolean;
  score?: number;
}

export const initialHomeworkList: HomeworkItem[] = [
  {
    id: 1,
    title: "Створення першого React додатку",
    course: "React JS",
    isCompleted: true,
    score: 11,
  },
  {
    id: 2,
    title: "Опціональні пропси та умовний рендеринг",
    course: "React JS",
    isCompleted: true,
    score: 12,
  },
  {
    id: 3,
    title: "Розробка REST API контролерів",
    course: "ASP.NET Core",
    isCompleted: false,
  },
  {
    id: 4,
    title: "Налаштування JWT автентифікації та Cookies",
    course: "Node.js & Express",
    isCompleted: true,
    score: 12,
  },
  {
    id: 5,
    title: "Захищені маршрути та роутинг у додатку",
    course: "React Router",
    isCompleted: false,
  },
];
