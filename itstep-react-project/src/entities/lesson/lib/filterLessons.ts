import type { Lesson, LessonFormatFilter } from "../model/types";

export function filterLessonsByFormat(
  lessons: Lesson[],
  format: LessonFormatFilter,
): Lesson[] {
  if (format === "online") return lessons.filter((lesson) => lesson.isOnline);
  if (format === "offline") return lessons.filter((lesson) => !lesson.isOnline);
  return lessons;
}

export function countLessonsByFormat(lessons: Lesson[]) {
  const onlineCount = lessons.filter((lesson) => lesson.isOnline).length;
  const offlineCount = lessons.length - onlineCount;
  return { onlineCount, offlineCount };
}
