export type StatusColorType = "red" | "yellow" | "green" | "blue";

export interface IColumnData {
  id: string;
  title: string;
  taskCount: number;
  tasks: ITaskItem[];
  headerColor: StatusColorType;
}

export interface ITaskItem {
  id: string;
  projectId: string;
  title: string;
  description: string;
  date: string;
  statusColor: StatusColorType;
  assignedTo: string;
}

export interface IItemCardProps {
  task: ITaskItem;
  columnColor: StatusColorType;
}

export const BorderColorMap: Record<StatusColorType, string> = {
  red: "border-red-500",
  yellow: "border-yellow-500",
  green: "border-green-500",
  blue: "border-blue-500"
};

export const BadgeColorMap: Record<StatusColorType, string> = {
  red: "bg-red-500",
  yellow: "bg-yellow-500",
  green: "bg-green-500",
  blue: "bg-blue-500",
};