export interface Lesson {
  id: number;
  topic: string;
  date: string;
  isOnline: boolean;
  zoomLink?: string;
}

export const lessonsData: Lesson[] = [
  {
    id: 1,
    topic: "Основи React та синтаксис JSX",
    date: "24 Вересня 2026, 18:30",
    isOnline: true,
    zoomLink: "https://zoom.us/j/111222333",
  },
  {
    id: 2,
    topic: "Компонентний підхід та типізація Props",
    date: "26 Вересня 2026, 18:30",
    isOnline: false,
  },
  {
    id: 3,
    topic: "Стилізація компонентів та умовний рендеринг",
    date: "29 Вересня 2026, 18:30",
    isOnline: true,
    zoomLink: "https://zoom.us/j/444555666",
  },
  {
    id: 4,
    topic: "Робота з масивами та метод .map()",
    date: "01 Жовтня 2026, 18:30",
    isOnline: false,
  },
  {
    id: 5,
    topic: "Хуки стану: useState та useReducer",
    date: "08 Жовтня 2026, 18:30",
    isOnline: true,
    zoomLink: "https://zoom.us/j/777888999",
  },
  {
    id: 6,
    topic: "Маршрутизація та захищені шляхи в React Router",
    date: "19 Листопада 2026, 18:30",
    isOnline: true,
    zoomLink: "https://zoom.us/j/191120260",
  },
];
