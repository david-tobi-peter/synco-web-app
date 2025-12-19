"use client";

import React from "react";
import { LayoutGrid, BarChart3, LucideIcon } from "lucide-react";

export type DashboardViewId = "kanban" | "analytics";

interface NavItem {
  id: DashboardViewId;
  label: string;
  icon: LucideIcon;
}

interface DashboardNavProps {
  activeTab: DashboardViewId;
  setActiveTab: (tab: DashboardViewId) => void;
}

export const DashboardNav: React.FC<DashboardNavProps> = ({ activeTab, setActiveTab }) => {

  const navItems: NavItem[] = [
    { id: "kanban", label: "Kanban Board", icon: LayoutGrid },
    { id: "analytics", label: "Analytics", icon: BarChart3 },
  ];

  return (
    <nav
      className="flex items-center px-6 py-1 bg-white/50 backdrop-blur-sm shadow-[0_1px_3px_rgba(0,0,0,0.04)]"
    >
      <div className="flex space-x-3">

        {navItems.map((item) => {
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`
                flex items-center space-x-2 px-4 py-1 rounded-lg font-medium transition-colors duration-150 cursor-pointer
                ${isActive
                  ? "bg-blue-500 text-white shadow-md"
                  : "text-gray-700 hover:bg-gray-100"
                }
              `}
            >
              <item.icon className="w-5 h-5" />
              <span>{item.label}</span>
            </button>
          );
        })}

      </div>
    </nav>
  );
};