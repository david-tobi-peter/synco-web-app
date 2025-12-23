export interface ColumnData {
  id: string;
  title: string;
  taskCount: number;
  tasks: TaskItem[];
  headerColor: "red" | "yellow" | "green" | "blue";
}

export interface TaskItem {
  id: string;
  projectId: string;
  title: string;
  description: string;
  date: string;
  statusColor: "red" | "yellow" | "green" | "blue";
  assignedTo: string;
}

export interface ItemCardProps {
  task: TaskItem;
  columnColor: string
}

export const ColorMap = {
  red: "bg-red-500",
  yellow: "bg-yellow-500",
  green: "bg-green-500",
  blue: "bg-blue-500"
};