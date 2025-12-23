import { use } from "react";
import { View } from "@/components/kanban";

export default function KanbanPage({ params }: { params: Promise<{ projectId: string }> }) {
  const { projectId } = use(params);

  return <View projectId={projectId} />;
}