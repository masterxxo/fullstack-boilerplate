import { Settings } from "lucide-react";
import { EmptyState, PageHeader } from "@repo/ui";

export default function SettingsPage() {
  return (
    <div className="space-y-6">
      <PageHeader title="Settings" subtitle="Account and application configuration." />
      <EmptyState
        icon={Settings}
        title="No settings"
        description="Configuration options will appear here."
      />
    </div>
  );
}
