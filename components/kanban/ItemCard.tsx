import { Clock, UserCircle2, X } from "lucide-react";
import { ItemCardProps } from "@/shared/kanban";

export const ItemCard: React.FC<ItemCardProps> = ({ task, columnColor }) => (
  <div
    className={`
      relative rounded-lg p-3
      bg-gradient-to-tr from-white via-white/95 to-white/90
      border-l-4 border-${columnColor}-500
      shadow-[0_1px_3px_rgba(0,0,0,0.08),0_4px_6px_rgba(0,0,0,0.04)]
      hover:shadow-[0_4px_6px_rgba(0,0,0,0.1),0_8px_12px_rgba(0,0,0,0.06)]
      transition-shadow duration-150
      cursor-grab active:cursor-grabbing
    `}
    data-task-id={task.id}
  >
    <button
      className="absolute top-2 right-2 text-gray-400 hover:text-red-500 transition-colors"
      aria-label="Remove task"
    >
      <X className="w-3 h-3" />
    </button>

    <h4 className="text-sm font-medium text-gray-800 leading-tight mb-1 pr-4 truncate">
      {task.title}
    </h4>

    <p className="text-[12px] text-gray-500 leading-relaxed line-clamp-2 min-h-[2.8em] mb-3">
      {task.description}
    </p>

    <div className="flex items-center justify-between text-[11px] text-gray-400">
      <div className="flex items-center gap-1">
        <Clock className="w-3 h-3" />
        <span>{task.date}</span>
      </div>

      <div className="flex items-center gap-1">
        <UserCircle2 className="w-3.5 h-3.5" />
        <span>{task.assignedTo}</span>
      </div>
    </div>
  </div>
);
