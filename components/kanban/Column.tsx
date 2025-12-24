"use client";

import { useState } from "react";
import { ChevronRight, ChevronDown, Plus } from "lucide-react";
import { BadgeColorMap, BorderColorMap, IColumnData, StatusColorType } from "@/shared/kanban";
import { ItemCard } from "./ItemCard";

export const Column: React.FC<{
  columnData: IColumnData;
  onMoveTask: (taskId: string, toColor: StatusColorType) => void;
  recentlyMovedTasks: Set<string>;
}> = ({ columnData, onMoveTask, recentlyMovedTasks }) => {
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [isOver, setIsOver] = useState(false);

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsOver(true);
  };

  const handleDragLeave = () => {
    setIsOver(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsOver(false);

    const raw = e.dataTransfer.getData("application/json");
    if (!raw) return;

    const { taskId } = JSON.parse(raw);
    onMoveTask(taskId, columnData.headerColor);
  };

  const PREVIEW_COUNT = 3;
  const visibleTasks = isCollapsed
    ? columnData.tasks.slice(0, PREVIEW_COUNT)
    : columnData.tasks;
  const remainingCount = columnData.tasks.length - PREVIEW_COUNT;

  return (
    <div
      className={`flex-shrink-0 w-80 rounded-lg bg-gradient-to-tr from-white/95 via-white/90 to-white/95 shadow-sm flex flex-col transition-all duration-150 ${isCollapsed ? '' : 'max-h-full'} ${isOver ? 'ring-2 ring-blue-400 shadow-lg' : ''}`}
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      onDrop={handleDrop}
    >
      <div className="flex items-center justify-between px-3 py-2 flex-shrink-0">
        <div className="flex items-center space-x-2">
          <h3 className="text-sm font-semibold text-gray-800">{columnData.title}</h3>
          <span
            className={`text-white text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center ${BadgeColorMap[columnData.headerColor]}`}
          >
            {columnData.taskCount}
          </span>
        </div>

        <div className="flex items-center space-x-1 text-gray-500">
          {columnData.id === "to-do" && !isCollapsed && (
            <button
              className="hover:text-blue-500 transition-colors p-1 rounded-full hover:bg-gray-200"
              aria-label="Add new task"
            >
              <Plus className="w-4 h-4 cursor-pointer" />
            </button>
          )}
          <button
            onClick={() => setIsCollapsed(!isCollapsed)}
            className="hover:text-blue-500 transition-colors p-1 rounded-full hover:bg-gray-200"
            aria-label={isCollapsed ? "Expand column" : "Collapse column"}
          >
            {isCollapsed ? (
              <ChevronRight className="w-4 h-4 cursor-pointer" />
            ) : (
              <ChevronDown className="w-4 h-4 cursor-pointer" />
            )}
          </button>
        </div>
      </div>

      <div className={`px-3 pb-3 ${isCollapsed ? '' : 'space-y-2 overflow-y-auto flex-grow'}`}>
        {isCollapsed ? (
          <div className="space-y-0">
            {visibleTasks.map((task, index) => (
              <div
                key={task.id}
                className={`border-l-4 ${BorderColorMap[columnData.headerColor]} rounded-l-md bg-white/80 pl-3 pr-2 py-1.5 text-sm text-gray-700  leading-tight truncate shadow-[2px_2px_4px_rgba(0,0,0,0.05)]`}
                style={{
                  marginLeft: `${index * 4}px`,
                  marginTop: index === 0 ? '0' : '-4px',
                  marginRight: `${(visibleTasks.length - 1 - index) * 4}px`
                }}
              >
                {task.title}
              </div>
            ))}

            {remainingCount > 0 ? (
              <button
                onClick={() => setIsCollapsed(false)}
                className="text-sm text-gray-500 hover:text-blue-500 pl-3 pt-2 transition-colors block cursor-pointer"
              >
                +{remainingCount} more task{remainingCount > 1 ? 's' : ''}
              </button>
            ) : (
              <div className="h-8" />
            )}
          </div>
        ) : (
          <>
            {columnData.tasks.map((task) => (
              <ItemCard
                key={task.id}
                task={task}
                columnColor={task.statusColor}
                isRecentlyMoved={recentlyMovedTasks.has(task.id)}
              />
            ))}
          </>
        )}
      </div>
    </div>
  );
};