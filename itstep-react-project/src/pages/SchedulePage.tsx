import { useState } from "react";
import LessonCard from "../components/LessonCard";
import { Section } from "@/shared/ui";
import StudyReminder from "../components/StudyReminder";
import { lessonsData } from "../shared/api/mocks/lessons";
import "../App.css";

export default function SchedulePage() {
  const [formatFilter, setFormatFilter] = useState<
    "all" | "online" | "offline"
  >("all");

  const filteredLessons = lessonsData.filter((lesson) => {
    if (formatFilter === "online") return lesson.isOnline;
    if (formatFilter === "offline") return !lesson.isOnline;
    return true;
  });

  const onlineCount = lessonsData.filter((l) => l.isOnline).length;
  const offlineCount = lessonsData.filter((l) => !l.isOnline).length;

  return (
    <div className="container mx-auto max-w-7xl px-4 py-8 flex flex-col gap-8">
      {/* Шапка сторінки */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-blue-950 sm:text-3xl">
            Розклад занять
          </h1>
          <p className="text-sm text-gray-500 mt-1">
            Графік пар, формат проведення та швидке підключення до Zoom-сесій
          </p>
        </div>

        {/* Швидкі фільтри формату */}
        <div className="flex items-center gap-2 bg-white p-1.5 rounded-xl border border-gray-200 shadow-sm">
          <button
            onClick={() => setFormatFilter("all")}
            className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-colors cursor-pointer ${
              formatFilter === "all"
                ? "bg-blue-600 text-white"
                : "text-gray-600 hover:bg-gray-100"
            }`}
          >
            Всі ({lessonsData.length})
          </button>
          <button
            onClick={() => setFormatFilter("online")}
            className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-colors cursor-pointer ${
              formatFilter === "online"
                ? "bg-green-600 text-white"
                : "text-gray-600 hover:bg-gray-100"
            }`}
          >
            Онлайн ({onlineCount})
          </button>
          <button
            onClick={() => setFormatFilter("offline")}
            className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-colors cursor-pointer ${
              formatFilter === "offline"
                ? "bg-amber-600 text-white"
                : "text-gray-600 hover:bg-gray-100"
            }`}
          >
            Офлайн ({offlineCount})
          </button>
        </div>
      </div>

      {/* Головний контент: Список занять + Віджет нагадувань */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
        {/* Список лекцій та практик */}
        <div className="lg:col-span-2">
          <Section title="Заплановані заняття">
            <div className="lessons-list">
              {filteredLessons.map((lesson) => (
                <LessonCard
                  key={lesson.id}
                  topic={lesson.topic}
                  date={lesson.date}
                  isOnline={lesson.isOnline}
                  zoomLink={lesson.zoomLink}
                />
              ))}
              {filteredLessons.length === 0 && (
                <p className="text-sm text-gray-500 py-6 text-center">
                  Занять у вибраному форматі не знайдено.
                </p>
              )}
            </div>
          </Section>
        </div>

        {/* Бічна панель: Нагадування та інформаційна картка */}
        <div className="flex flex-col gap-6">
          <Section title="Нагадування про заняття">
            <StudyReminder />
          </Section>

          <div className="bg-blue-50 border border-blue-200 p-4 rounded-xl text-sm text-blue-900">
            <h4 className="font-bold mb-1">Інформація про розклад:</h4>
            <p className="text-xs text-blue-800 leading-relaxed">
              Посилання на Zoom стає активним за 10 хвилин до початку пари. У
              разі проведення офлайн-занять очікуємо вас в аудиторії 404.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
