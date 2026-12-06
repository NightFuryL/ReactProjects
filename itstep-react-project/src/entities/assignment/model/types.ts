export type AssignmentStatus = "Здано" | "Не здано";

export type AssignmentFilterStatus = "all" | AssignmentStatus;

export interface Assignment {
  id: string;
  courseTitle: string;
  moduleTitle: string;
  description: string;
  issueDate: string;
  deadlineDate: string;
  status: AssignmentStatus;
}
