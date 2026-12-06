import { type CourseDetails } from "../model/types";

export function toggleCourseModule(
  items: CourseDetails[],
  courseId: string,
  moduleName: string,
) {
  const course = items.find((c) => c.id === courseId);
  if (!course) return;

  const mod = course.modules.find((m) => m.name === moduleName);
  if (!mod) return;

  mod.isCompleted = !mod.isCompleted;
  course.completedModules = course.modules.filter((m) => m.isCompleted).length;
}
