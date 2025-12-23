import { ChevronDown, Plus } from "lucide-react";
import { ColorMap, ColumnData } from "@/shared/kanban";
import { ItemCard } from "./ItemCard";

export const Column: React.FC<{ columnData: ColumnData }> = ({ columnData }) => {
  const columnBorderColor = ColorMap[columnData.headerColor];

  return (
    <div
      className={`
        flex-shrink-0 w-80 rounded-lg
        bg-gradient-to-tr from-white/95 via-white/90 to-white/95
        shadow-sm
        flex flex-col max-h-full
        transition-shadow duration-150
      `}
    >
      <div className="flex items-center justify-between px-3 py-2">
        <div className="flex items-center space-x-2">
          <h3 className="text-sm font-semibold text-gray-800">{columnData.title}</h3>
          <span
            className={`
              ${columnBorderColor.replace("border-", "bg-")}
              text-white text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center
            `}
          >
            {columnData.taskCount}
          </span>
        </div>

        <div className="flex items-center space-x-1 text-gray-500">
          {columnData.id === "to-do" && (
            <button
              className="hover:text-blue-500 transition-colors p-1 rounded-full hover:bg-gray-200"
              aria-label="Add new task"
            >
              <Plus className="w-4 h-4 cursor-pointer" />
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
          <ItemCard key={task.id} task={task} columnColor={task.statusColor} />
        ))}
      </div>
    </div>
  );
};
