import Link from "next/link";
import { ActiveTab } from "@/shared/dashboard";

interface DashboardNavProps {
  activeTab: ActiveTab;
  projectId: string;
}

export const DashboardNav = ({ activeTab, projectId }: DashboardNavProps) => {
  const tabs: { activeTab: ActiveTab; label: string }[] = [
    { activeTab: "kanban", label: "Kanban" },
    { activeTab: "analytics", label: "Analytics" },
  ];

  return (
    <nav className="flex gap-4 border-b px-4">
      {tabs.map((tab) => (
        <Link
          key={tab.activeTab}
          href={`/project/${projectId}/${tab.activeTab}`}
          className={`py-2 px-4 ${activeTab === tab.activeTab
            ? "border-b-2 border-blue-500 font-semibold"
            : "text-gray-600"
            }`}
        >
          {tab.label}
        </Link>
      ))}
    </nav>
  );
};