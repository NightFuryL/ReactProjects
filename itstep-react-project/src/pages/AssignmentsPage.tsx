import { Suspense, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import api from "../shared/api/client";
import {
  assignmentsData,
  type Assignment,
} from "../shared/api/mocks/assignments";
import { initialHomeworkList } from "../shared/api/mocks/homework";
import HomeworkCard from "../components/HomeworkCard";
import AssignmentCard from "../components/AssignmentCard";
import AssignmentDetails from "../components/AssignmentDetails";
import AssignmentDetailsSkeleton from "../components/AssignmentDetailsSkeleton";
import { Section } from "@/shared/ui";
import "../App.css";

const fetchAssignments = async (): Promise<Assignment[]> => {
  const response = await api.get("/api/assignments");
  return response.data;
};

export default function AssignmentsPage() {
  const [homeworkList, setHomeworkList] = useState(initialHomeworkList);
  const [selectedAssignmentId, setSelectedAssignmentId] = useState<
    string | null
  >(null);
  const [filterStatus, setFilterStatus] = useState<
    "all" | "Здано" | "Не здано"
  >("all");

  const { data: assignments = assignmentsData } = useQuery<Assignment[]>({
    queryKey: ["assignments"],
    queryFn: fetchAssignments,
  });

  const handleTurnInHomework = (hwId: number) => {
    setHomeworkList((prev) =>
      prev.map((hw) =>
        hw.id === hwId ? { ...hw, isCompleted: true, score: 11 } : hw,
      ),
    );
  };

  const filteredAssignments = assignments.filter((item) => {
    if (filterStatus === "all") return true;
    return item.status === filterStatus;
  });

  const completedCount =
    homeworkList.filter((h) => h.isCompleted).length +
    assignments.filter((a) => a.status === "Здано").length;
  const totalCount = homeworkList.length + assignments.length;

  return (
    <div className="container mx-auto max-w-7xl px-4 py-8 flex flex-col gap-8">
      {/* Шапка сторінки */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-blue-950 sm:text-3xl">
            Домашні завдання та Завдання
          </h1>
          <p className="text-sm text-gray-500 mt-1">
            Контролюйте виконання робіт, статус перевірки та дедлайни
          </p>
        </div>

        {/* Швидка статистика */}
        <div className="flex items-center gap-3 bg-blue-50 border border-blue-200 px-4 py-2 rounded-xl text-sm">
          <span className="text-blue-900 font-semibold">
            Прогрес виконання:
          </span>
          <span className="bg-blue-600 text-white text-xs font-bold px-2.5 py-1 rounded-full">
            {completedCount} / {totalCount} здано
          </span>
        </div>
      </div>

      {/* Секція: Поточні домашні роботи */}
      <Section title="Мої домашні завдання">
        <div className="cards-list">
          {homeworkList.map((hw) => (
            <HomeworkCard
              key={hw.id}
              title={hw.title}
              course={hw.course}
              isCompleted={hw.isCompleted}
              score={hw.score}
              onToggleComplete={() => handleTurnInHomework(hw.id)}
            />
          ))}
        </div>
      </Section>

      {/* Секція: Практичні завдання курсу з деталізацією */}
      <Section title="Практичні завдання (Assignments)">
        <div className="flex items-center justify-between gap-4 mb-4 flex-wrap">
          <p className="text-sm text-gray-600">
            Оберіть завдання для перегляду деталей та зміни статусу:
          </p>

          {/* Фільтрація за статусом */}
          <div className="flex items-center gap-2">
            <button
              onClick={() => setFilterStatus("all")}
              className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-colors cursor-pointer ${
                filterStatus === "all"
                  ? "bg-blue-600 text-white"
                  : "bg-gray-100 text-gray-700 hover:bg-gray-200"
              }`}
            >
              Всі ({assignments.length})
            </button>
            <button
              onClick={() => setFilterStatus("Здано")}
              className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-colors cursor-pointer ${
                filterStatus === "Здано"
                  ? "bg-emerald-600 text-white"
                  : "bg-gray-100 text-gray-700 hover:bg-gray-200"
              }`}
            >
              Здані
            </button>
            <button
              onClick={() => setFilterStatus("Не здано")}
              className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-colors cursor-pointer ${
                filterStatus === "Не здано"
                  ? "bg-amber-600 text-white"
                  : "bg-gray-100 text-gray-700 hover:bg-gray-200"
              }`}
            >
              В процесі
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-start">
          <div className="flex flex-col gap-3">
            {filteredAssignments.map((assignment) => (
              <AssignmentCard
                key={assignment.id}
                id={assignment.id}
                courseTitle={assignment.courseTitle}
                issueDate={assignment.issueDate}
                status={assignment.status}
                isSelected={selectedAssignmentId === assignment.id}
                onClick={() => setSelectedAssignmentId(assignment.id)}
              />
            ))}
            {filteredAssignments.length === 0 && (
              <p className="text-sm text-gray-500 py-4">
                За обраним фільтром завдань не знайдено.
              </p>
            )}
          </div>

          <Suspense
            key={selectedAssignmentId}
            fallback={<AssignmentDetailsSkeleton />}
          >
            <AssignmentDetails id={selectedAssignmentId} />
          </Suspense>
        </div>
      </Section>
    </div>
  );
}
