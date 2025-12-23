import { redirect } from "next/navigation";

export default function ProjectPage(params: { projectId: string }) {
  redirect(`/project/${params.projectId}/kanban`);
}