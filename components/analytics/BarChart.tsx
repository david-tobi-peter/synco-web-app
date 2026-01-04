"use client";

import { useState, useMemo } from "react";
import { Calendar, ChevronDown } from "lucide-react";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from "recharts";
import { MOCK_TASKS } from "@/data/kanban";

interface IAnalyticsViewProps {
  projectId: string;
}

const TIMEFRAMES = [
  { label: "Last 7 days", days: 7 },
  { label: "Last 30 days", days: 30 },
  { label: "Last 90 days", days: 90 },
  { label: "Last 6 months", days: 180 },
  { label: "All time", days: null }
];

const COLORS = ["#3b82f6", "#8b5cf6", "#ec4899", "#f59e0b", "#10b981", "#06b6d4", "#f97316"];

export const BarChartView = ({ projectId }: IAnalyticsViewProps) => {
  const [selectedTimeframe, setSelectedTimeframe] = useState(TIMEFRAMES[1]);
  const [isTimeframeDropdownOpen, setIsTimeframeDropdownOpen] = useState(false);

  const chartData = useMemo(() => {
    const projectTasks = MOCK_TASKS.filter(task => task.projectId === projectId);

    const now = new Date();
    const filteredTasks = selectedTimeframe.days
      ? projectTasks.filter(task => {
        const taskDate = new Date(task.date);
        const diffTime = now.getTime() - taskDate.getTime();
        const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
        return diffDays <= selectedTimeframe.days && diffDays >= 0;
      })
      : projectTasks;

    const taskCounts = filteredTasks.reduce((acc, task) => {
      acc[task.assignedTo] = (acc[task.assignedTo] || 0) + 1;
      return acc;
    }, {} as Record<string, number>);

    return Object.entries(taskCounts)
      .map(([name, count]) => ({ name, count }))
      .sort((a, b) => b.count - a.count);
  }, [projectId, selectedTimeframe]);

  const totalTasks = useMemo(() => {
    return chartData.reduce((sum, item) => sum + item.count, 0);
  }, [chartData]);

  return (
    <div className="flex-grow flex flex-col min-h-0">
      <div className="relative z-10 flex items-center justify-between px-6 py-3 bg-white/80 border border-white/60 shadow-[0_4px_20px_rgba(0,0,0,0.06)]">
        <h2 className="text-lg font-medium text-gray-700 tracking-tight">Analytics</h2>

        <div className="relative">
          <button
            onClick={() => setIsTimeframeDropdownOpen(!isTimeframeDropdownOpen)}
            className="flex items-center gap-2 px-3 py-1.5 text-sm font-medium text-gray-600 hover:text-gray-700 bg-white/60 border border-white/60 rounded-lg shadow-sm hover:shadow transition-all duration-150"
          >
            <Calendar className="w-4 h-4" />
            <span>{selectedTimeframe.label}</span>
            <ChevronDown
              className={`w-3.5 h-3.5 text-gray-500 transition-transform duration-150 ${isTimeframeDropdownOpen ? "rotate-180" : ""
                }`}
            />
          </button>

          {isTimeframeDropdownOpen && (
            <>
              <div
                className="fixed inset-0 z-10"
                onClick={() => setIsTimeframeDropdownOpen(false)}
              />
              <div className="absolute top-full right-0 mt-2 w-48 bg-white/95 backdrop-blur-sm border border-gray-200 rounded-lg shadow-lg z-20">
                <div className="p-1">
                  {TIMEFRAMES.map((timeframe) => (
                    <button
                      key={timeframe.label}
                      onClick={() => {
                        setSelectedTimeframe(timeframe);
                        setIsTimeframeDropdownOpen(false);
                      }}
                      className={`w-full text-left px-3 py-2 rounded-md transition-colors text-sm ${timeframe.label === selectedTimeframe.label
                        ? "bg-blue-50 text-blue-700 font-medium"
                        : "text-gray-700 hover:bg-gray-100"
                        }`}
                    >
                      {timeframe.label}
                    </button>
                  ))}
                </div>
              </div>
            </>
          )}
        </div>
      </div>

      <div className="flex-grow p-6 overflow-auto">
        <div className="max-w-6xl mx-auto space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="bg-gradient-to-tr from-white/95 via-white/90 to-white/95 backdrop-blur-sm rounded-lg p-5 shadow-sm border border-white/60">
              <p className="text-sm text-gray-500 mb-1">Total Tasks</p>
              <p className="text-3xl font-semibold text-gray-800">{totalTasks}</p>
            </div>
            <div className="bg-gradient-to-tr from-white/95 via-white/90 to-white/95 backdrop-blur-sm rounded-lg p-5 shadow-sm border border-white/60">
              <p className="text-sm text-gray-500 mb-1">Team Members</p>
              <p className="text-3xl font-semibold text-gray-800">{chartData.length}</p>
            </div>
            <div className="bg-gradient-to-tr from-white/95 via-white/90 to-white/95 backdrop-blur-sm rounded-lg p-5 shadow-sm border border-white/60">
              <p className="text-sm text-gray-500 mb-1">Avg per Member</p>
              <p className="text-3xl font-semibold text-gray-800">
                {chartData.length > 0 ? (totalTasks / chartData.length).toFixed(1) : 0}
              </p>
            </div>
          </div>

          <div className="bg-gradient-to-tr from-white/95 via-white/90 to-white/95 backdrop-blur-sm rounded-lg p-6 shadow-sm border border-white/60">
            <h3 className="text-lg font-semibold text-gray-800 mb-6">
              Tasks by Team Member
            </h3>

            {chartData.length > 0 ? (
              <ResponsiveContainer width="100%" height={400}>
                <BarChart data={chartData} margin={{ top: 20, right: 30, left: 20, bottom: 60 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" vertical={false} />
                  <XAxis
                    dataKey="name"
                    angle={-45}
                    textAnchor="end"
                    height={80}
                    tick={{ fill: "#6b7280", fontSize: 12 }}
                  />
                  <YAxis tick={{ fill: "#6b7280", fontSize: 12 }} />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "rgba(255, 255, 255, 0.95)",
                      backdropFilter: "blur(8px)",
                      border: "1px solid rgba(229, 231, 235, 0.8)",
                      borderRadius: "8px",
                      boxShadow: "0 4px 6px rgba(0,0,0,0.1)"
                    }}
                    cursor={{ fill: "rgba(59, 130, 246, 0.08)" }}
                  />
                  <Bar dataKey="count" radius={[8, 8, 0, 0]}>
                    {chartData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            ) : (
              <div className="flex items-center justify-center h-64 text-gray-400">
                <p>No tasks found for the selected timeframe</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};