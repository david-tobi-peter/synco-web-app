"use client";

import React, { use } from "react";
import { TopBar, DashboardNav } from "@/components/dashboard";
import { useSelectedLayoutSegment } from "next/navigation";
import { ActiveTab } from "@/shared/dashboard";

interface DashboardLayoutProps {
  children: React.ReactNode;
  params: Promise<{ projectId: string }>;
}

export default function DashboardLayout({ children, params }: DashboardLayoutProps) {
  const { projectId } = use(params);

  const segment = useSelectedLayoutSegment();
  const currentView = (segment || "kanban") as ActiveTab;

  return (
    <div className="flex flex-col h-screen">
      <div className="sticky top-0 z-20 shadow-lg">
        <TopBar />
        <DashboardNav
          activeTab={currentView}
          projectId={projectId}
        />
      </div>

      <div className="flex-grow min-h-0">
        {children}
      </div>
    </div>
  );
}