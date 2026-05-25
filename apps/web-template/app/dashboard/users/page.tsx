import { Users } from "lucide-react";
import { EmptyState, PageHeader } from "@repo/ui";

export default function UsersPage() {
  return (
    <div className="space-y-6">
      <PageHeader title="Users" subtitle="List of application users." />
      <EmptyState
        icon={Users}
        title="No users"
        description="The user list will appear here once data is connected."
      />
    </div>
  );
}
