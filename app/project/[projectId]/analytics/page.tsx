import { use } from "react";
import { BarChartView } from "@/components/analytics";

export default function Page({ params }: { params: Promise<{ projectId: string }> }) {
  const { projectId } = use(params);

  return <BarChartView projectId={projectId} />;
}