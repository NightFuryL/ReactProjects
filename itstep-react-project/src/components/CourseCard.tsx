import { type Module } from "@/data/courses";

interface CourseCardProps {
  title: string;
  completedModules: number;
  modules: Module[];
  onSelect: () => void;
}

export default function CourseCard({
  title,
  completedModules,
  modules,
  onSelect,
}: CourseCardProps) {
  return (
    <div
      onClick={onSelect}
      className="p-5 m-2 rounded-lg border-2 shadow-sm transition-all border-blue-400 hover:shadow-md w-72 cursor-pointer"
    >
      <h2 className="text-xl font-bold">{title}</h2>
      <p className="text-sm font-mono">
        Прогрес: {completedModules}/{modules.length}
      </p>
    </div>
  );
}
