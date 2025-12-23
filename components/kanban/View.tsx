import { Plus, Link, ArrowRight } from "lucide-react";

export const View = () => (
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