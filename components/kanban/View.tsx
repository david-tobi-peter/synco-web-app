"use client";

import { useState, useMemo, useEffect, useRef } from "react";
import { useRouter } from "next/navigation";
import { ChevronDown } from "lucide-react";
import { Column } from "./Column";
import { MOCK_TASKS } from "@/data/kanban";
import { MOCK_TEAMS } from "@/data/team";
import { IColumnData, StatusColorType } from "@/shared/kanban";

interface IKanbanViewProps {
  projectId: string;
}

export const View = ({ projectId }: IKanbanViewProps) => {
  const router = useRouter();
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [tasks, setTasks] = useState(MOCK_TASKS);
  const [recentlyMoved, setRecentlyMoved] = useState<Set<string>>(new Set());
  const timeoutsRef = useRef<Map<string, NodeJS.Timeout>>(new Map());

  const { currentProject, currentTeam, teamProjects } = useMemo(() => {
    const teamWithProject = MOCK_TEAMS.find(team =>
      team.projects.some(p => p.id === projectId)
    );

    if (!teamWithProject) {
      return { currentProject: null, currentTeam: null, teamProjects: [] };
    }

    const project = teamWithProject.projects.find(p => p.id === projectId);

    return {
      currentProject: project ?? null,
      currentTeam: teamWithProject,
      teamProjects: teamWithProject.projects,
    };
  }, [projectId]);

  const projectColumns: IColumnData[] = useMemo(() => {
    const projectTasks = tasks.filter(task => task.projectId === projectId);

    return [
      {
        id: "to-do",
        title: "To Do",
        headerColor: "red",
        tasks: projectTasks.filter(t => t.statusColor === "red"),
        taskCount: projectTasks.filter(t => t.statusColor === "red").length,
      },
      {
        id: "in-progress",
        title: "In Progress",
        headerColor: "yellow",
        tasks: projectTasks.filter(t => t.statusColor === "yellow"),
        taskCount: projectTasks.filter(t => t.statusColor === "yellow").length,
      },
      {
        id: "in-review",
        title: "In Review",
        headerColor: "blue",
        tasks: projectTasks.filter(t => t.statusColor === "blue"),
        taskCount: projectTasks.filter(t => t.statusColor === "blue").length,
      },
      {
        id: "done",
        title: "Done",
        headerColor: "green",
        tasks: projectTasks.filter(t => t.statusColor === "green"),
        taskCount: projectTasks.filter(t => t.statusColor === "green").length,
      },
    ];
  }, [projectId, tasks]);

  const handleProjectSwitch = (newProjectId: string) => {
    router.push(`/project/${newProjectId}/kanban`);
    setIsDropdownOpen(false);
  };

  const handleMoveTask = (taskId: string, toColor: StatusColorType) => {
    setTasks(prevTasks =>
      prevTasks.map(task =>
        task.id === taskId ? { ...task, statusColor: toColor } : task
      )
    );

    // Clear any existing timeout for this task
    const existingTimeout = timeoutsRef.current.get(taskId);
    if (existingTimeout) {
      clearTimeout(existingTimeout);
    }

    // Add to recently moved
    setRecentlyMoved(prev => new Set(prev).add(taskId));

    // Remove after 5 seconds
    const timeout = setTimeout(() => {
      setRecentlyMoved(prev => {
        const newSet = new Set(prev);
        newSet.delete(taskId);
        return newSet;
      });
      timeoutsRef.current.delete(taskId);
    }, 5000);

    timeoutsRef.current.set(taskId, timeout);
  };

  // Cleanup timeouts on unmount
  useEffect(() => {
    return () => {
      timeoutsRef.current.forEach(timeout => clearTimeout(timeout));
    };
  }, []);

  if (!currentProject) {
    return (
      <div className="flex items-center justify-center h-full">
        <p className="text-gray-500">Project not found</p>
      </div>
    );
  }

  return (
    <div className="flex-grow flex flex-col min-h-0">
      <div className="relative z-10 flex items-center justify-between px-6 py-3 bg-white/80 border border-white/60 shadow-[0_4px_20px_rgba(0,0,0,0.06)]">
        <div className="relative">
          <button
            onClick={() => setIsDropdownOpen(!isDropdownOpen)}
            className="flex items-center gap-2 text-lg font-medium text-gray-700 tracking-tight hover:text-gray-600 transition-colors duration-150"
          >
            <span className="flex-1 min-w-0 truncate">
              {currentProject.name}
            </span>

            <ChevronDown
              className={`w-4 h-4 text-gray-500 transition-transform duration-150 ${isDropdownOpen ? "rotate-180" : ""} cursor-pointer`}
            />
          </button>

          {isDropdownOpen && (
            <>
              <div
                className="fixed inset-0 z-10"
                onClick={() => setIsDropdownOpen(false)}
              />

              <div className="absolute top-full left-0 mt-2 w-80 bg-white border border-gray-200 rounded-lg shadow-lg z-20 max-h-96 overflow-y-auto">
                <div className="p-2 border-b border-gray-100 bg-gray-50">
                  <p className="text-xs font-medium text-gray-500 uppercase px-2 py-1">
                    {currentTeam?.name} Projects
                  </p>
                </div>
                <div className="p-1">
                  {teamProjects.map((project) => (
                    <button
                      key={project.id}
                      onClick={() => handleProjectSwitch(project.id)}
                      className={`w-full text-left px-3 py-2 rounded-md transition-colors cursor-pointer ${project.id === projectId
                        ? 'bg-blue-50 text-blue-700 font-medium'
                        : 'text-gray-700 hover:bg-gray-100'
                        }`}
                    >
                      {project.name}
                    </button>
                  ))}
                </div>
              </div>
            </>
          )}
        </div>
      </div>

      <div className="flex space-x-4 p-4 overflow-x-auto items-start">
        {projectColumns.map((column) => (
          <Column
            key={column.id}
            columnData={column}
            onMoveTask={handleMoveTask}
            recentlyMovedTasks={recentlyMoved}
          />
        ))}
      </div>
    </div>
  );
};