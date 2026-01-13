import { DashboardShell } from "@/app/components/layout/DashboardShell";
import { DashboardContent } from "@/app/components/dashboard/DashboardContent";

export default function Home() {
  return (
    <DashboardShell>
      <DashboardContent />
    </DashboardShell>
  );
}
