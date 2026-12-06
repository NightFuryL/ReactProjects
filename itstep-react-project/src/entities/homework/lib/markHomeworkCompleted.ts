import type { HomeworkItem } from "../model/types";

export function markHomeworkCompleted(
  list: HomeworkItem[],
  hwId: number,
  defaultScore = 11,
): HomeworkItem[] {
  return list.map((hw) =>
    hw.id === hwId ? { ...hw, isCompleted: true, score: defaultScore } : hw,
  );
}
