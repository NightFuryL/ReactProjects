import { Link, useParams } from "react-router";
import { useQuery } from "@tanstack/react-query";
import {
  ArrowLeft,
  CheckCircle2,
  Circle,
  Loader2,
  GraduationCap,
  Sparkles,
} from "lucide-react";
import api from "../shared/api/client";
import { type CourseDetails } from "@/entities/course";
import { courseDetailsData } from "@/shared/api/mocks/courses";
import CourseReview from "../components/CourseReview";
import { Section } from "@/shared/ui";
import "../App.css";

const fetchCourseById = async (courseId: string): Promise<CourseDetails> => {
  try {
    const response = await api.get<CourseDetails>(`/api/courses/${courseId}`);
    return response.data;
  } catch (err) {
    // Резервне джерело з локальних даних
    const local = courseDetailsData.find((c) => c.id === courseId);
    if (local) return local;
    throw err;
  }
};

export default function CourseDetailsPage() {
  const { id } = useParams<{ id: string }>();

  const {
    data: course,
    isLoading,
    isError,
  } = useQuery({
    queryKey: ["course-details", id],
    queryFn: () => fetchCourseById(id || "c1"),
    enabled: Boolean(id),
  });

  if (isLoading) {
    return (
      <div className="container mx-auto max-w-5xl px-4 py-16 flex flex-col items-center justify-center gap-3">
        <Loader2 className="w-8 h-8 text-blue-600 animate-spin" />
        <p className="text-gray-500 text-sm">Завантаження деталей курсу...</p>
      </div>
    );
  }

  if (isError || !course) {
    return (
      <div className="container mx-auto max-w-3xl px-4 py-16 text-center">
        <div className="p-8 bg-red-50 border border-red-200 rounded-2xl">
          <h2 className="text-xl font-bold text-red-900 mb-2">
            Курс не знайдено
          </h2>
          <p className="text-sm text-red-700 mb-6">
            За вказаним ідентифікатором ({id}) не знайдено жодного курсу або
            сталася помилка завантаження.
          </p>
          <Link
            to="/search"
            className="inline-flex items-center gap-2 px-4 py-2 bg-blue-900 text-white text-sm font-semibold rounded-lg hover:bg-blue-800 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Повернутися до каталогу курсів
          </Link>
        </div>
      </div>
    );
  }

  const completedModules = course.completedModules ?? 0;
  const totalModules = course.modules?.length ?? 0;
  const progressPercent =
    totalModules > 0 ? Math.round((completedModules / totalModules) * 100) : 0;

  return (
    <div className="container mx-auto max-w-5xl px-4 py-8 flex flex-col gap-8">
      {/* Навігація та повернення назад */}
      <div className="flex items-center justify-between flex-wrap gap-4">
        <Link
          to="/search"
          className="inline-flex items-center gap-2 text-sm font-semibold text-blue-600 hover:text-blue-800 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          Назад до пошуку курсів
        </Link>

        <div className="text-xs text-gray-400">
          ID курсу: <span className="font-mono text-gray-600">{course.id}</span>
        </div>
      </div>

      {/* Головна картка курсу (Hero card) */}
      <div className="bg-white border border-gray-200 rounded-2xl p-6 sm:p-8 shadow-xs flex flex-col gap-6">
        <div className="flex flex-col md:flex-row md:items-start justify-between gap-6">
          <div className="flex-1">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-50 text-blue-700 text-xs font-semibold mb-3">
              <Sparkles className="w-3.5 h-3.5" />
              Навчальний курс
            </div>
            <h1 className="text-2xl sm:text-3xl font-bold text-gray-900">
              {course.title}
            </h1>
            <p className="text-gray-600 mt-3 text-base leading-relaxed">
              {course.description}
            </p>
          </div>

          {/* Картка викладача */}
          <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 sm:w-72 shrink-0 flex items-center gap-3">
            <div className="w-12 h-12 rounded-full bg-blue-900 text-white flex items-center justify-center font-bold text-lg shrink-0">
              <GraduationCap className="w-6 h-6" />
            </div>
            <div>
              <span className="text-xs font-semibold uppercase text-gray-400 block">
                Викладач курсу
              </span>
              <span className="text-sm font-bold text-gray-900 block">
                {course.teacher}
              </span>
              <span className="text-xs text-emerald-600 font-medium">
                ● Сертифікований інструктор
              </span>
            </div>
          </div>
        </div>

        {/* Прогрес та показники */}
        <div className="pt-4 border-t border-gray-100 flex flex-col gap-2">
          <div className="flex items-center justify-between text-xs sm:text-sm font-semibold text-gray-700">
            <span>Прогрес вивчення модулів:</span>
            <span className="text-blue-700">
              {completedModules} з {totalModules} модулів ({progressPercent}%)
            </span>
          </div>
          <div className="w-full bg-gray-100 rounded-full h-3 overflow-hidden">
            <div
              className="bg-blue-600 h-3 rounded-full transition-all duration-500 ease-out"
              style={{ width: `${progressPercent}%` }}
            />
          </div>
        </div>
      </div>

      {/* Модулі та навчальна програма курсу */}
      <Section title="Програма курсу та модулі">
        <div className="flex flex-col divide-y divide-gray-100">
          {course.modules && course.modules.length > 0 ? (
            course.modules.map((m, index) => (
              <div
                key={m.name}
                className="py-3.5 flex items-center justify-between gap-4 hover:bg-slate-50/60 px-2 rounded-lg transition-colors"
              >
                <div className="flex items-center gap-3">
                  <span className="text-xs font-mono font-bold text-gray-400 w-6">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span className="text-sm sm:text-base font-semibold text-gray-800">
                    {m.name}
                  </span>
                </div>

                <div className="flex items-center gap-1.5 shrink-0">
                  {m.isCompleted ? (
                    <span className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-full">
                      <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                      Завершено
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1 text-xs font-semibold text-gray-500 bg-gray-100 px-2.5 py-1 rounded-full">
                      <Circle className="w-3.5 h-3.5 text-gray-400" />
                      Заплановано
                    </span>
                  )}
                </div>
              </div>
            ))
          ) : (
            <p className="text-sm text-gray-500 py-4">
              Модулі для цього курсу ще формуються.
            </p>
          )}
        </div>
      </Section>

      {/* Секція відгуків */}
      <div className="bg-white border border-gray-200 rounded-2xl p-6 sm:p-8 shadow-xs">
        <CourseReview courseId={course.id} initialCourseName={course.title} />
      </div>
    </div>
  );
}
