"use client";

import { useState, useEffect, useCallback } from "react";
import { useRouter } from "next/navigation";
import { Loader2, Folder, Users } from "lucide-react";
import { Team } from "@/shared/team";
import { MOCK_TEAMS } from "@/data/team";

const ProjectModal: React.FC<{ team: Team; onClose: () => void }> = ({ team, onClose }) => {
  const router = useRouter();

  const handleProjectClick = (projectId: string) => {
    router.push(`/project/${projectId}/kanban`);
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50">
      <div className="bg-white p-6 rounded-xl shadow-2xl w-96">
        <h3 className="text-xl font-bold mb-4 text-gray-800 flex items-center">
          <Folder className="w-5 h-5 mr-2 text-blue-500" />
          Projects in {team.name}
        </h3>
        <ul className="space-y-2">
          {team.projects.map((project) => (
            <li key={project.id}>
              <button
                onClick={() => handleProjectClick(project.id)}
                className="w-full text-left p-3 rounded-lg bg-gray-50 hover:bg-blue-100 transition-colors cursor-pointer text-gray-700"
              >
                {project.name}
              </button>
            </li>
          ))}
        </ul>
        <button
          onClick={onClose}
          className="mt-6 w-full py-2 border border-gray-300 rounded-lg text-gray-600 hover:bg-gray-100"
        >
          Close
        </button>
      </div>
    </div>
  );
};

export default function AuthPage() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isAuthenticating, setIsAuthenticating] = useState(true);
  const [selectedTeam, setSelectedTeam] = useState<Team | null>(null);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsAuthenticating(false);
      setIsAuthenticated(true);
    }, 3000);

    return () => clearTimeout(timer);
  }, []);

  const handleTeamClick = useCallback((team: Team) => {
    setSelectedTeam(team);
  }, []);

  const handleModalClose = useCallback(() => {
    setSelectedTeam(null);
  }, []);

  if (isAuthenticating) {
    return (
      <div className="fixed inset-0 bg-gray-900 bg-opacity-90 flex flex-col justify-center items-center z-50">
        <Loader2 className="w-10 h-10 text-white animate-spin mb-4" />
        <p className="text-white text-lg">Authenticating User...</p>
      </div>
    );
  }

  if (isAuthenticated) {
    return (
      <div className="min-h-screen bg-gray-100 p-10">
        <div className="max-w-3xl mx-auto">
          <h1 className="text-3xl font-extrabold text-gray-900 mb-8 flex items-center">
            <Users className="w-7 h-7 mr-3 text-blue-600" />
            Select a Team
          </h1>

          <div className="space-y-4">
            {MOCK_TEAMS.map((team) => (
              <button
                key={team.id}
                onClick={() => handleTeamClick(team)}
                className="w-full text-left p-5 bg-white border border-gray-200 rounded-xl shadow-sm hover:shadow-lg hover:border-blue-400 transition-all duration-200 cursor-pointer"
              >
                <h2 className="text-xl font-semibold text-gray-800">{team.name}</h2>
                <p className="text-sm text-gray-500 mt-1">{team.projects.length} Projects Available</p>
              </button>
            ))}
          </div>

          {selectedTeam && (
            <ProjectModal team={selectedTeam} onClose={handleModalClose} />
          )}
        </div>
      </div>
    );
  }

  return <div className="p-10">Authentication Failed. Please log in again.</div>;
}