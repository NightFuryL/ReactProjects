import { memo } from "react";
import { type Module } from "../model/types";

interface CourseCardProps {
  id: string;
  title: string;
  completedModules: number;
  modules: Module[];
  onSelect: (courseId: string) => void;
}

export const CourseCard = memo(function CourseCard({
  id,
  title,
  completedModules,
  modules,
  onSelect,
}: CourseCardProps) {
  return (
    <div
      onClick={() => onSelect(id)}
      className="p-5 m-2 rounded-lg border-2 shadow-sm transition-all border-blue-400 hover:shadow-md w-72 cursor-pointer"
    >
      <h2 className="text-xl font-bold">{title}</h2>
      <p className="text-sm font-mono">
        Прогрес: {completedModules}/{modules.length}
      </p>
    </div>
  );
});
