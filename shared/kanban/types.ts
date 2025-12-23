export interface ColumnData {
  id: string;
  title: string;
  taskCount: number;
  tasks: TaskItem[];
  headerColor: "red" | "yellow" | "green" | "blue" | "gray";
}

export interface TaskItem {
  id: string;
  projectId: string;
  title: string;
  description: string;
  date: string;
  statusColor: "red" | "yellow" | "green";
  assignedTo: string;
}

export interface ItemCardProps {
  task: TaskItem;
}