import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { auth } from "@repo/auth";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  PageHeader,
} from "@repo/ui";

export default async function DashboardPage() {
  const session = await auth.api.getSession({ headers: await headers() });

  // Server-side guard (in addition to the middleware).
  if (!session) {
    redirect("/login");
  }

  return (
    <div className="space-y-6">
      <PageHeader title="Dashboard" subtitle="Welcome back to the panel." />

      <Card>
        <CardHeader>
          <CardTitle>Your account</CardTitle>
          <CardDescription>Details of the signed-in user.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-1 text-sm">
          <p>
            Signed in as: <strong>{session.user.email}</strong>
          </p>
          {session.user.name ? (
            <p className="text-muted-foreground">{session.user.name}</p>
          ) : null}
        </CardContent>
      </Card>
    </div>
  );
}
