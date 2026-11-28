import { useAppSelector } from "@/store/hooks";

export default function ModulesLeft() {
  const remainingModules = useAppSelector((state) =>
    state.courses.items.reduce(
      (total, course) =>
        total + (course.modules.length - course.completedModules),
      0,
    ),
  );

  return (
    <div className="flex items-center gap-2 bg-blue-800/80 border border-blue-600/50 px-3 py-1.5 rounded-full text-sm">
      <span className="text-blue-200">Залишилось модулів:</span>
      <span className="bg-amber-400 text-blue-950 font-bold px-2 py-0.5 rounded-full text-xs">
        {remainingModules}
      </span>
    </div>
  );
}
