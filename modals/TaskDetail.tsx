"use client";

import { MOCK_TEAM_MEMBERS } from "@/data/team";
import { ITaskItem } from "@/shared/kanban";
import { X, Clock, UserCircle2, ChevronDown, ExternalLink, Link as LinkIcon, Plus } from "lucide-react";
import { ConfirmationModal } from "./Confirmation";
import { useTaskDetailModalState } from "@/hooks/kanban";
import { useState } from "react";

export const TaskDetailModal: React.FC<{
  task: ITaskItem;
  onClose: () => void;
  onDelete: () => void;
  canModify: boolean;
}> = ({ task, onClose, onDelete, canModify }) => {
  const state = useTaskDetailModalState(task);

  const getBackgroundGradient = (() => {
    switch (task.statusColor) {
      case "red": {
        return "from-red-100/60 via-red-50/40";
      }
      case "yellow": {
        return "from-yellow-100/60 via-yellow-50/40";
      }
      case "blue": {
        return "from-blue-100/60 via-blue-50/40";
      }
      case "green": {
        return "from-green-100/60 via-green-50/40";
      }
      default: {
        return "from-gray-100/60 via-gray-50/40";
      }
    }
  })();


  const showLinks = ["yellow", "blue", "green"].includes(task.statusColor);
  const showActivity = ["yellow", "blue", "green"].includes(task.statusColor);
  const canCertify =
    (task.statusColor === "blue" && !state.certifiedBy) ||
    (task.statusColor === "green" && state.certifiedBy);

  const handleDelete = () => {
    onDelete();
    state.setShowDeleteConfirm(false);
  };

  const Header = () => (
    <div className="p-6 pb-4">
      {state.isEditing && task.statusColor === "red" ? (
        <input
          type="text"
          value={state.editedTitle}
          onChange={(e) => state.setEditedTitle(e.target.value)}
          className="text-2xl font-semibold text-gray-800 mb-4 w-full bg-white/50 border-b-2 border-gray-300 focus:border-blue-500 outline-none pb-2 rounded-t-lg px-2"
        />
      ) : (
        <h2 className="text-2xl font-semibold text-gray-800 mb-4 pr-10">{state.editedTitle}</h2>
      )}

      <div className="flex items-center gap-4 text-sm text-gray-600">
        <div className="flex items-center gap-1.5 bg-white/50 px-3 py-1.5 rounded-lg">
          <Clock className="w-4 h-4" />
          <span>{task.date}</span>
        </div>

        <div className="flex items-center gap-1.5 bg-white/50 px-3 py-1.5 rounded-lg relative cursor-pointer">
          <UserCircle2 className="w-4 h-4" />
          {state.isEditing && task.statusColor === "red" ? (
            <div>
              <button
                onClick={() => state.setShowAssigneeDropdown(!state.showAssigneeDropdown)}
                className="text-gray-800 flex items-center gap-1 cursor-pointer"
              >
                {state.editedAssignee} <ChevronDown className="w-3 h-3" />
              </button>
              {state.showAssigneeDropdown && (
                <>
                  <div className="fixed inset-0 z-40" onClick={() => state.setShowAssigneeDropdown(false)} />
                  <ul className="absolute top-full left-0 mt-1 w-40 bg-white/95 backdrop-blur-md rounded-lg shadow-lg border border-gray-200/50 overflow-hidden z-50">
                    {MOCK_TEAM_MEMBERS.map((member) => (
                      <li
                        key={member.name}
                        onClick={() => state.handleAssigneeSelect(member.name)}
                        className="px-3 py-2 hover:bg-blue-50 text-gray-700 transition-all cursor-pointer text-sm"
                      >
                        {member.name}
                      </li>
                    ))}
                  </ul>
                </>
              )}
            </div>
          ) : (
            <span>{state.editedAssignee}</span>
          )}
        </div>
      </div>
    </div>
  );

  const Description = () => (
    <div>
      <h3 className="text-sm font-semibold text-gray-700 mb-2">Description</h3>
      {state.isEditing && task.statusColor === "red" ? (
        <textarea
          value={state.editedDescription}
          onChange={(e) => state.setEditedDescription(e.target.value)}
          className="w-full text-gray-600 leading-relaxed bg-white/60 backdrop-blur-sm border border-white/40 rounded-xl p-3 outline-none focus:border-blue-400 focus:bg-white/80 resize-none transition-all"
          rows={4}
        />
      ) : (
        <p className="text-gray-600 leading-relaxed bg-white/40 backdrop-blur-sm rounded-xl p-3">
          {state.editedDescription}
        </p>
      )}
    </div>
  );

  const LinksSection = () => {
    if (!showLinks) return null;

    const AddLinkOverlay: React.FC<{
      onAdd: (link: { label: string; url: string }) => void;
      onCancel: () => void;
    }> = ({ onAdd, onCancel }) => {
      const [label, setLabel] = useState("");
      const [url, setUrl] = useState("");

      return (
        <>
          <div className="fixed inset-0 z-40" onClick={onCancel} />

          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-white/95 backdrop-blur-xl border border-gray-200/50 rounded-xl shadow-[0_20px_60px_rgba(0,0,0,0.3)] p-6 z-50 w-80">
            <h4 className="text-lg font-semibold text-gray-800 mb-4">Add New Link</h4>

            <input
              type="text"
              value={label}
              onChange={(e) => setLabel(e.target.value)}
              placeholder="Link label (e.g., GitHub PR #123)"
              className="w-full p-2 rounded-lg border border-gray-300 bg-white/50 mb-3 text-sm outline-none focus:border-blue-400 cursor-text"
              autoFocus
            />
            <input
              type="text"
              value={url}
              onChange={(e) => setUrl(e.target.value)}
              placeholder="https://..."
              className="w-full p-2 rounded-lg border border-gray-300 bg-white/50 mb-4 text-sm outline-none focus:border-blue-400 cursor-text"
            />

            <div className="flex gap-2">
              <button
                onClick={() => {
                  if (!label.trim() || !url.trim()) return;
                  onAdd({ label: label.trim(), url: url.trim() });
                }}
                className="flex-1 px-4 py-2 bg-blue-500/90 text-white rounded-lg hover:bg-blue-600 transition-all text-sm font-medium cursor-pointer"
              >
                Add
              </button>
              <button
                onClick={onCancel}
                className="px-4 py-2 bg-gray-200/80 text-gray-700 rounded-lg hover:bg-gray-300 transition-all text-sm font-medium cursor-pointer"
              >
                Cancel
              </button>
            </div>
          </div>
        </>
      );
    };

    return (
      <div>
        <div className="flex items-center justify-between mb-3">
          <h3 className="text-sm font-semibold text-gray-700">Links</h3>
          {task.statusColor === "yellow" && (
            <button
              onClick={(e) => {
                e.stopPropagation();
                state.setShowAddLinkOverlay(true);
              }}
              className="flex items-center gap-1 text-xs text-blue-600 hover:text-blue-700 bg-white/50 px-2 py-1 rounded-lg hover:bg-white/80 transition-all cursor-pointer"
            >
              <Plus className="w-3 h-3" />
              Add Link
            </button>
          )}
        </div>

        {state.links.length === 0 ? (
          <p className="text-sm text-gray-500 italic bg-white/40 backdrop-blur-sm rounded-lg p-3">
            {task.statusColor === "yellow" ? "No links added yet" : "No links were added"}
          </p>
        ) : (
          <div className="flex flex-wrap gap-2">
            {state.links.map((link, index) => (
              <a
                key={index}
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1.5 bg-white/60 backdrop-blur-sm px-3 py-1.5 rounded-lg hover:bg-white/80 transition-all text-sm text-gray-700 cursor-pointer"
                title={link.url}
              >
                <LinkIcon className="w-3.5 h-3.5 text-blue-600" />
                <span className="max-w-[150px] truncate">{link.label}</span>
              </a>
            ))}
          </div>
        )}

        {state.showAddLinkOverlay && (
          <AddLinkOverlay
            onAdd={(newLink) => {
              state.setLinks([...state.links, newLink]);
              state.setShowAddLinkOverlay(false);
            }}
            onCancel={() => state.setShowAddLinkOverlay(false)}
          />
        )}
      </div>
    );
  };

  const ActivitySection = () => {
    if (!showActivity) return null;

    return (
      <div className="flex flex-col">
        <div className="flex items-center justify-between mb-3">
          <h3 className="text-sm font-semibold text-gray-700">Activity</h3>
          {task.statusColor === "yellow" && !state.isAddingActivity && (
            <button
              onClick={() => state.setIsAddingActivity(true)}
              className="flex items-center gap-1 text-xs text-blue-600 hover:text-blue-700 bg-white/50 px-2 py-1 rounded-lg hover:bg-white/80 transition-all cursor-pointer"
            >
              <Plus className="w-3 h-3" />
              Add Activity
            </button>
          )}
        </div>

        <div className="flex flex-col gap-2 overflow-y-auto" style={{ maxHeight: "300px" }}>
          {state.activityLogs.length === 0 && !state.isAddingActivity && (
            <p className="text-sm text-gray-500 italic bg-white/40 backdrop-blur-sm rounded-lg p-3">
              {task.statusColor === "yellow" ? "No activity added yet" : "No activity was added"}
            </p>
          )}

          {state.activityLogs.map((log, index) => (
            <div key={index} className="flex items-start gap-2 bg-white/60 backdrop-blur-sm rounded-lg p-3">
              <UserCircle2 className="w-4 h-4 mt-0.5 text-gray-600 flex-shrink-0" />
              <div className="flex-1 min-w-0">
                <p className="text-xs text-gray-500 mb-0.5">
                  <span className="font-medium text-gray-700">{log.user}</span> · {log.date}
                </p>
                <p className="text-sm text-gray-700 leading-relaxed">{log.entry}</p>
              </div>
            </div>
          ))}

          {state.isAddingActivity && (
            <div className="bg-white/60 backdrop-blur-sm rounded-lg p-3 border border-blue-400">
              <textarea
                value={state.activityInput}
                onChange={(e) => state.setActivityInput(e.target.value)}
                placeholder="What's happening with this task?"
                className="w-full bg-transparent outline-none text-sm text-gray-700 resize-none cursor-text"
                rows={3}
                autoFocus
              />
              <div className="flex gap-2 mt-2">
                <button
                  onClick={() => {
                    if (!state.activityInput.trim()) return;
                    state.setActivityLogs([
                      ...state.activityLogs,
                      {
                        user: "You",
                        date: new Date().toISOString().slice(0, 10),
                        entry: state.activityInput.trim(),
                      },
                    ]);
                    state.setActivityInput("");
                    state.setIsAddingActivity(false);
                  }}
                  className="px-3 py-1 bg-blue-500/90 text-white rounded-lg hover:bg-blue-600 transition-all text-xs font-medium cursor-pointer"
                >
                  Add
                </button>
                <button
                  onClick={() => {
                    state.setActivityInput("");
                    state.setIsAddingActivity(false);
                  }}
                  className="px-3 py-1 bg-gray-200/80 text-gray-700 rounded-lg hover:bg-gray-300 transition-all text-xs font-medium cursor-pointer"
                >
                  Cancel
                </button>
              </div>
            </div>
          )}
        </div>
      </div >
    );
  };


  const CertificationSection = () => (
    canCertify && !state.certifiedBy ? (
      <button
        onClick={state.handleCertify}
        className="w-full px-4 py-2 bg-blue-500/90 text-white rounded-lg hover:bg-blue-600 transition-all text-sm font-medium flex items-center justify-center gap-2 cursor-pointer shadow-lg"
      >
        <ExternalLink className="w-4 h-4" />
        Certify Task
      </button>
    ) : state.certifiedBy ? (
      <div className="flex items-center gap-2 bg-green-50/60 backdrop-blur-sm rounded-lg p-3 text-sm text-green-700">
        <ExternalLink className="w-4 h-4" />
        <span>
          Certified by <strong>{state.certifiedBy.name}</strong> on {state.certifiedBy.date}
        </span>
      </div>
    ) : null
  );

  const FooterRedTask = () => (
    task.statusColor === "red" && (
      <div className="px-6 pb-6 flex gap-2">
        {canModify && (
          <button
            onClick={() => state.setIsEditing(!state.isEditing)}
            className="px-4 py-2 bg-blue-500/90 text-white rounded-lg hover:bg-blue-600 transition-all text-sm font-medium cursor-pointer shadow-lg"
          >
            {state.isEditing ? "Save" : "Edit"}
          </button>
        )}
        {canModify && (
          <button
            onClick={() => state.setShowDeleteConfirm(true)}
            className="px-4 py-2 bg-red-500/90 text-white rounded-lg hover:bg-red-600 transition-all text-sm font-medium cursor-pointer shadow-lg"
          >
            Delete
          </button>
        )}
      </div>
    )
  );

  return (
    <>
      <div className="fixed inset-0 bg-black/40 backdrop-blur-sm flex items-center justify-center z-50" onClick={onClose}>
        <div
          className={`bg-gradient-to-br ${getBackgroundGradient} to-white/95 backdrop-blur-2xl rounded-2xl shadow-[0_20px_60px_rgba(0,0,0,0.3)] border border-white/20 w-[600px] max-h-[80vh] overflow-y-auto relative`}
          onClick={(e) => e.stopPropagation()}
        >
          <button onClick={onClose} className="absolute top-4 right-4 p-1.5 rounded-full text-gray-400 hover:text-gray-600 bg-white/50 hover:bg-white/80 transition-all cursor-pointer z-10">
            <X className="w-5 h-5" />
          </button>

          <Header />
          <div className="px-6 pb-6 space-y-6">
            <Description />
            <LinksSection />
            <ActivitySection />
            <CertificationSection />
          </div>
          <FooterRedTask />
        </div>
      </div>

      {state.showDeleteConfirm && (
        <ConfirmationModal
          title="Delete Task"
          confirmButtonText="Delete"
          confirmButtonColor="red"
          message={`Are you sure you want to delete "${task.title}"?\n\nThis action cannot be undone.`}
          onConfirm={handleDelete}
          onCancel={() => state.setShowDeleteConfirm(false)}
        />
      )}
    </>
  );
};
