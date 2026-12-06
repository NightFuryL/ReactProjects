export function calculateCourseProgress(
  completedModules: number,
  totalModules: number,
): number {
  if (totalModules <= 0) return 0;

  const percentage = Math.round((completedModules / totalModules) * 100);
  return Math.min(100, Math.max(0, percentage));
}
