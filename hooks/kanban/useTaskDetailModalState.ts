import { useState } from "react";
import { ITaskActivityEntry, ITaskCertifier, ITaskItem, ITaskLink } from "@/shared/kanban";

export const useTaskDetailModalState = (task: ITaskItem) => {
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);

  const [isEditing, setIsEditing] = useState(false);
  const [editedTitle, setEditedTitle] = useState(task.title);
  const [editedDescription, setEditedDescription] = useState(task.description);
  const [editedAssignee, setEditedAssignee] = useState(task.assignedTo);

  const [showAssigneeDropdown, setShowAssigneeDropdown] = useState(false);

  const [activityLogs, setActivityLogs] = useState<ITaskActivityEntry[]>(task.activityLogs || []);
  const [activityInput, setActivityInput] = useState("");
  const [isAddingActivity, setIsAddingActivity] = useState(false);

  const [links, setLinks] = useState<ITaskLink[]>(task.links || []);
  const [activeLinkOverlay, setActiveLinkOverlay] = useState<number | null>(null);
  const [showAddLinkOverlay, setShowAddLinkOverlay] = useState(false);
  const [newLink, setNewLink] = useState<ITaskLink>({ label: "", url: "" });

  const [certifiedBy, setCertifiedBy] = useState<ITaskCertifier | null>(task.certifiedBy || null);

  const handleAssigneeSelect = (memberName: string) => {
    setEditedAssignee(memberName);
    setShowAssigneeDropdown(false);
  };

  const handleAddActivity = () => {
    if (!activityInput.trim()) {
      setIsAddingActivity(false);
      return;
    }
    setActivityLogs([
      { user: "Current User", date: new Date().toLocaleDateString(), entry: activityInput },
    ]);
    setActivityInput("");
    setIsAddingActivity(false);
  };

  const handleAddLink = () => {
    if (!newLink.label.trim() || !newLink.url.trim()) return;
    setLinks([{ ...newLink }]);
    setNewLink({ label: "", url: "" });
    setShowAddLinkOverlay(false);
  };

  const handleCertify = () => {
    if (task.statusColor === "green") return;
    setCertifiedBy({ name: "Certifier User", date: new Date().toLocaleDateString() });
  };

  return {
    showDeleteConfirm,
    setShowDeleteConfirm,
    isEditing,
    setIsEditing,
    editedTitle,
    setEditedTitle,
    editedDescription,
    setEditedDescription,
    editedAssignee,
    setEditedAssignee,
    showAssigneeDropdown,
    setShowAssigneeDropdown,
    activityLogs,
    setActivityLogs,
    activityInput,
    setActivityInput,
    isAddingActivity,
    setIsAddingActivity,
    links,
    setLinks,
    activeLinkOverlay,
    setActiveLinkOverlay,
    showAddLinkOverlay,
    setShowAddLinkOverlay,
    newLink,
    setNewLink,
    certifiedBy,
    setCertifiedBy,
    handleAssigneeSelect,
    handleAddActivity,
    handleAddLink,
    handleCertify,
  };
};