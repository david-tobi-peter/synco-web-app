import React from "react";
import { User } from "lucide-react";

export const TopBar: React.FC = () => {
  const dummyUserId = "06425776324425162766";

  return (
    <div
      className="flex items-center justify-between px-6 py-2"
    >

      <h1 className="text-xl font-bold tracking-tight text-blue-500">
        ARCHIV
      </h1>

      <div className="flex items-center space-x-2 text-sm">
        <span className="text-gray-600 hidden sm:inline">User ID: {dummyUserId}</span>

        <div className="relative ml-2">
          <User className="w-6 h-6 rounded-full bg-gray-600 text-white p-0.5" />
        </div>
      </div>
    </div>
  );
};