export interface Task {
  id: string;
  title: string;
  description: string;
  status: "pending" | "in_progress" | "completed";
  priority: "low" | "medium" | "high";
  assignee: string;
  dueDate: string;
  createdAt: string;
  category: string;
}

export interface ISOStandard {
  id: string;
  uuid: string;
  code: string;
  classification_code: string;
  title: string;
  description: string;
  version: string;
  publishedDate: string;
  createdAt: string;
}

export interface ISOStandardCreatePayload {
  code: string;
  classification_code: string;
  title: string;
  description?: string;
  version?: string;
  publishedDate?: string;
}

export interface ISOStandardUpdatePayload {
  code?: string;
  classification_code?: string;
  title?: string;
  description?: string;
  version?: string;
  publishedDate?: string;
}

export interface ActionPlan {
  id: string;
  title: string;
  description: string;
  tasks: Task[];
  progress: number;
  startDate: string;
  endDate: string;
  responsible: string;
}

export interface DashboardStats {
  totalTasks: number;
  completedTasks: number;
  pendingTasks: number;
  overdueTasks: number;
}
