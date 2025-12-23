import { Link, ArrowRight } from "lucide-react";

export const View = () => (
  <div className="p-8">
    <h2 className="text-2xl font-semibold text-gray-800 mb-4">Analytics Dashboard</h2>
    <p className="text-gray-500">This is the analytics and reporting view.</p>
    <Link href="/analytics/report" className="flex items-center space-x-1 mt-4 text-blue-500 hover:underline">
      <span>Proceed to Kanban Column setup</span>
      <ArrowRight className="w-4 h-4" />
    </Link>
  </div>
);