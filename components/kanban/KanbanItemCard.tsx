import { Clock, UserCircle2, X } from "lucide-react";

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

const statusColorMap = {
  red: "bg-red-500",
  yellow: "bg-yellow-500",
  green: "bg-green-500",
};

export const KanbanItemCard: React.FC<KanbanItemCardProps> = ({ task }) => {
  return (
    <div
      className={`
        relative bg-white p-3 rounded-lg shadow-sm border-l-4 
        ${statusColorMap[task.statusColor] || "border-gray-300"} 
        hover:shadow-md transition-shadow duration-150 cursor-grab active:cursor-grabbing
      `}
      data-task-id={task.id}
    >
      <button
        className="absolute top-2 right-2 text-gray-400 hover:text-red-500 transition-colors"
        aria-label="Remove task"
      >
        <X className="w-3 h-3" />
      </button>
      <h4 className="text-sm font-semibold text-gray-800 mb-1 leading-snug pr-4">
        {task.title}
      </h4>
      <p className="text-xs text-gray-500 mb-3 line-clamp-2">
        {task.description}
      </p>
      <div className="flex items-center space-x-1 text-gray-500">
        <Clock className="w-3 h-3" />
        <span>{task.date}</span>
      </div>
      <div className="flex items-center space-x-1 text-blue-600">
        <UserCircle2 className="w-4 h-4" />
        <span>{task.assignedTo}</span>
      </div>
    </div>
  );
}