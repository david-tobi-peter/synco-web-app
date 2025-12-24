"use client";

import { useState } from "react";
import { Clock, UserCircle2, MoreHorizontal } from "lucide-react";
import { BorderColorMap, IItemCardProps } from "@/shared/kanban";
import { TaskDetailModal } from "@/modals";

const FadedBorderColorMap = {
  red: "border-red-300",
  yellow: "border-yellow-200",
  blue: "border-blue-300",
  green: "border-green-300"
};

export const ItemCard: React.FC<IItemCardProps & { isRecentlyMoved?: boolean }> = ({
  task,
  columnColor,
  isRecentlyMoved = false
}) => {
  const [showModal, setShowModal] = useState(false);
  const canModify = columnColor === "red";

  const handleCardClick = (e: React.MouseEvent) => {
    const target = e.target as HTMLElement;
    if (!target.closest("[data-open-modal]")) return;

    setShowModal(true);
  };

  const handleDelete = () => {
    setShowModal(false);
  };

  const handleDragStart = (e: React.DragEvent) => {
    e.dataTransfer.setData(
      "application/json",
      JSON.stringify({
        taskId: task.id,
        fromColor: task.statusColor,
      })
    );
    e.dataTransfer.effectAllowed = "move";
  };

  const borderColor = isRecentlyMoved
    ? FadedBorderColorMap[columnColor]
    : BorderColorMap[columnColor];

  return (
    <>
      <div
        className={`relative rounded-lg p-3 bg-gradient-to-tr from-white via-white/95 to-white/90 border-l-4 ${borderColor} shadow-[0_1px_3px_rgba(0,0,0,0.08),0_4px_6px_rgba(0,0,0,0.04)] hover:shadow-[0_4px_6px_rgba(0,0,0,0.1),0_8px_12px_rgba(0,0,0,0.06)] transition-all duration-300 cursor-grab active:cursor-grabbing group
        `}
        data-task-id={task.id}
        onClick={handleCardClick}
        draggable
        onDragStart={handleDragStart}
      >
        <button
          data-open-modal
          className="absolute top-2 right-2 p-1 rounded-full bg-white/90 text-gray-400 hover:text-blue-500 hover:bg-blue-50 transition-all shadow-sm opacity-0 group-hover:opacity-100 cursor-pointer"
          aria-label="See task details"
        >
          <MoreHorizontal className="w-4 h-4" />
        </button>

        <h4 className="text-sm font-medium text-gray-800 leading-tight mb-1 pr-8 truncate">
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

      {showModal && (
        <TaskDetailModal
          task={task}
          onClose={() => setShowModal(false)}
          onDelete={handleDelete}
          canModify={canModify}
        />
      )}
    </>
  );
};