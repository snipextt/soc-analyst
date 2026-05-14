import { NavigateToSignIn } from '@wacht/nextjs';
import { auth } from '@wacht/nextjs/server';
import { headers } from 'next/headers';
import { AgentFrame } from './agent-frame';

export default async function SocPage() {
  const wacht = auth(await headers());

  if (!wacht.isAuthenticated || !wacht.userId) {
    return <NavigateToSignIn />;
  }

  return (
    <main className="min-h-screen">
      <AgentFrame />
    </main>
  );
}
