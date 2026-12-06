import { useState } from "react";
import { CheckCircle, CheckCircle2 } from "lucide-react";
import { Link } from "react-router";

import { useAppDispatch, useAppSelector } from "@/shared/model/redux";

import type { Module } from "../model/types";
import {
  toggleModuleOptimistic,
  toggleModuleThunk,
} from "../model/coursesSlice";
import { calculateCourseProgress } from "../lib/calculateProgress";

interface CourseProgressProps {
  courseId: string;
}

export function CourseProgress({ courseId }: CourseProgressProps) {
  const dispatch = useAppDispatch();
  const [pendingModule, setPendingModule] = useState<string | null>(null);

  const courseDetails = useAppSelector((state) =>
    state.courses.items.find((c) => c.id === courseId),
  );

  if (!courseDetails) {
    return <div>Курс не знайдено.</div>;
  }

  const handleToggleModule = async (module: Module) => {
    setPendingModule(module.name);
    dispatch(toggleModuleOptimistic({ courseId, moduleName: module.name }));

    try {
      await dispatch(
        toggleModuleThunk({ courseId, moduleName: module.name }),
      ).unwrap();
    } catch {
      alert("Не вдалось зберегти прогрес модуля. Спробуйте ще раз.");
    } finally {
      setPendingModule(null);
    }
  };

  const progressPercentage = calculateCourseProgress(
    courseDetails.completedModules,
    courseDetails.modules.length,
  );

  return (
    <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200 w-full max-width-sm">
      <h3 className="font-bold text-lg text-gray-800 mb-4">
        📈 Прогрес курсу: {courseDetails?.title}
      </h3>

      <div className="space-y-4 mb-6">
        <div>
          <div>
            <p className="font-medium text-gray-600">
              {courseDetails?.description}
            </p>
          </div>

          <div className="flex justify-between text-sm mb-1">
            <span className="font-medium text-gray-600">Пройдено уроків: </span>
            <span className="font-bold text-blue-600">
              {courseDetails.completedModules} / {courseDetails?.modules.length}
            </span>
          </div>

          <div className="w-full bg-gray-100 rounded-full h-2.5 overflow-hidden">
            <div
              className="bg-blue-600 h-2.5 rounded-full transition-all duration-500 ease-out"
              style={{ width: `${progressPercentage}%` }}
            ></div>
          </div>
        </div>

        <div>
          {courseDetails?.modules.map((m, index) => {
            return (
              <div key={m.name} className="flex justify-between">
                <div>
                  <span className="font-mono">{index + 1}.</span>{" "}
                  <span className="font-bold tracking-wide">{m.name}</span>
                </div>

                <button
                  disabled={pendingModule === m.name}
                  onClick={() => handleToggleModule(m)}
                  className={`px-3 py-1 text-sm rounded-md transition-colors ${
                    m.isCompleted ? "text-green-700" : "text-gray-700"
                  }`}
                >
                  {m.isCompleted ? <CheckCircle /> : <CheckCircle2 />}
                </button>
              </div>
            );
          })}
        </div>

        <Link
          to={`/courses/${courseId}`}
          className="mt-4 block text-center text-xs font-semibold py-2 px-3 rounded-lg bg-blue-50 text-blue-700 hover:bg-blue-100 border border-blue-200 transition-colors"
        >
          Детальна сторінка курсу та відгуки →
        </Link>
      </div>
    </div>
  );
}
