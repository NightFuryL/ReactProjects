export type LessonFormatFilter = "all" | "online" | "offline";

export interface Lesson {
  id: number;
  topic: string;
  date: string;
  isOnline: boolean;
  zoomLink?: string;
}
