import { ChevronDown, Plus } from "lucide-react";
import { KanbanItemCard, TaskItem } from "./KanbanItemCard";

export interface ColumnData {
  id: string;
  title: string;
  taskCount: number;
  tasks: TaskItem[];
  headerColor: "red" | "yellow" | "green" | "blue" | "gray";
}

interface KanbanColumnProps {
  columnData: ColumnData;
}

const headerColorMap = {
  red: "bg-red-500",
  yellow: "bg-yellow-500",
  green: "bg-green-500",
  blue: "bg-blue-500",
  gray: "bg-gray-500",
};

export const KanbanColumn: React.FC<KanbanColumnProps> = ({ columnData }) => {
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
          <KanbanItemCard key={task.id} task={task} />
        ))}
      </div>
    </div>
  )
}