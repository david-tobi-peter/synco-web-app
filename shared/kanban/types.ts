export interface ColumnData {
  id: string;
  title: string;
  taskCount: number;
  tasks: TaskItem[];
  headerColor: "red" | "yellow" | "green" | "blue" | "gray";
}

export interface TaskItem {
  id: string;
  title: string;
  description: string;
  date: string;
  statusColor: "red" | "yellow" | "green";
  assignedTo: string;
}

export interface KanbanItemCardProps {
  task: TaskItem;
}