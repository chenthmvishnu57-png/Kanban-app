export interface Task {
  id: number;
  title: string;
  description: string;
  stageId: number;
  status: string;
  priority: string;
  assignee: string;
}