import type { Assignment, AssignmentFilterStatus } from "../model/types";

export function filterAssignmentsByStatus(
  assignments: Assignment[],
  status: AssignmentFilterStatus,
): Assignment[] {
  if (status === "all") return assignments;
  return assignments.filter((item) => item.status === status);
}
