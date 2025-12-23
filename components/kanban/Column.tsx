import { ChevronDown, Clock, Plus, UserCircle2, X } from "lucide-react";
import { ColumnData, ItemCardProps } from "@/shared/kanban";

const statusColorMap = {
  red: "bg-red-500",
  yellow: "bg-yellow-500",
  green: "bg-green-500",
};

const ItemCard: React.FC<ItemCardProps> = ({ task }) => {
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

interface ColumnProps {
  columnData: ColumnData;
}

const headerColorMap = {
  red: "bg-red-500",
  yellow: "bg-yellow-500",
  green: "bg-green-500",
  blue: "bg-blue-500",
  gray: "bg-gray-500",
};

export const Column: React.FC<ColumnProps> = ({ columnData }) => {
  return (
    <div className="flex-shrink-0 w-80 bg-gray-50 rounded-lg shadow-md flex flex-col max-h-full">
      <div className="flex items-center space-x-2">
        <h3 className="text-sm font-semibold text-gray-800">
          {columnData.title}
        </h3>
        <span
          className={`
            ${headerColorMap[columnData.headerColor] || "bg-gray-500"}
            text-white text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center
          `}
        >
          {columnData.taskCount}
        </span>
        <div className="flex items-center space-x-1 text-gray-500">
          {columnData.id === "todo" && (
            <button
              className="hover:text-blue-500 transition-colors p-1 rounded-full hover:bg-gray-200"
              aria-label="Add new task"
            >
              <Plus className="w-4 h-4" />
            </button>
          )}
          <button
            className="hover:text-blue-500 transition-colors p-1 rounded-full hover:bg-gray-200"
            aria-label="Column options"
          >
            <ChevronDown className="w-4 h-4" />
          </button>
        </div>
      </div>
      <div className="p-3 space-y-3 overflow-y-auto flex-grow">
        {columnData.tasks.map((task) => (
          <ItemCard key={task.id} task={task} />
        ))}
      </div>
    </div>
  )
}