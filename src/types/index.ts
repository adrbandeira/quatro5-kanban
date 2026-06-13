export type TaskStatus = "backlog" | "in_progress" | "review" | "done";
export type TaskPriority = "low" | "medium" | "high";

export interface Member {
  id: string;
  name: string;
  email: string;
  avatar: string | null;
  createdAt: string;
}

export interface Task {
  id: string;
  title: string;
  description: string | null;
  status: TaskStatus;
  priority: TaskPriority;
  dueDate: string | null;
  createdAt: string;
  updatedAt: string;
  memberId: string | null;
  member: Member | null;
}

export interface KpiData {
  totalTasks: number;
  completedOnTime: number;
  completedLate: number;
  overdue: number;
  inProgress: number;
  completionRate: number;
  tasksByMember: { member: Member; total: number; done: number }[];
  avgTimeByStatus: { status: string; avgDays: number }[];
  wip: number;
}