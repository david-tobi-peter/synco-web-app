"use client";

import { useState } from "react";
import Link from "next/link";
import { TopBar, DashboardNav, DashboardViewId } from "@/components";
import { Plus, ArrowRight } from "lucide-react";

const KanbanView = () => (
  <div className="p-8">
    <div className="flex items-center justify-between pb-4 mb-6">
      <h2 className="text-2xl font-semibold text-gray-800">Kanban Board View</h2>
      <button className="btn-primary flex items-center space-x-2">
        <Plus className="w-5 h-5" />
        <span>New Item</span>
      </button>
    </div>
    <p className="text-gray-500">This is the Kanban board content area. We will build the columns here.</p>
    <Link href="/kanban/column-setup" className="flex items-center space-x-1 mt-4 text-blue-500 hover:underline">
      <span>Proceed to Kanban Column setup</span>
      <ArrowRight className="w-4 h-4" />
    </Link>
  </div>
);

const AnalyticsView = () => (
  <div className="p-8">
    <h2 className="text-2xl font-semibold text-gray-800 mb-4">Analytics Dashboard</h2>
    <p className="text-gray-500">This is the analytics and reporting view.</p>
    <Link href="/analytics/report" className="flex items-center space-x-1 mt-4 text-blue-500 hover:underline">
      <span>Proceed to Kanban Column setup</span>
      <ArrowRight className="w-4 h-4" />
    </Link>
  </div>
);


export default function DashboardPage() {
  const [currentView, setCurrentView] = useState<DashboardViewId>("kanban");

  return (
    <div className="flex flex-col h-full">
      <div className="sticky top-0 z-20 shadow-lg">
        <TopBar />
        <DashboardNav activeTab={currentView} setActiveTab={setCurrentView} />
      </div>

      {currentView === "kanban" ? <KanbanView /> : <AnalyticsView />}
    </div>
  );
}