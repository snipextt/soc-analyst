import { headers } from 'next/headers';
import { NavigateToSignIn } from '@wacht/nextjs';
import { auth } from '@wacht/nextjs/server';
import { ThemeToggle } from '@/components/theme-toggle';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';

export default async function AccountPage() {
  const wacht = auth(await headers());

  if (!wacht.isAuthenticated || !wacht.userId) {
    return <NavigateToSignIn />;
  }

  return (
    <main className="mx-auto w-full max-w-3xl px-4 py-8 sm:px-6">
      <header className="mb-8 flex items-center justify-between gap-4">
        <div>
          <p className="text-sm font-medium text-muted-foreground">Protected route</p>
          <h1 className="text-3xl font-semibold">Account</h1>
        </div>
        <ThemeToggle />
      </header>

      <Card>
        <CardHeader>
          <CardTitle>Server auth state</CardTitle>
          <CardDescription>
            This page is protected by <code>proxy.ts</code> and reads Wacht auth with{' '}
            <code>auth(await headers())</code>.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <pre className="overflow-x-auto rounded-lg border bg-muted p-4 text-sm">
            {JSON.stringify(
              {
                userId: wacht.userId,
                organizationId: wacht.organizationId,
                workspaceId: wacht.workspaceId,
              },
              null,
              2,
            )}
          </pre>
        </CardContent>
      </Card>
    </main>
  );
}
