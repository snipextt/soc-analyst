'use client';

import { AlertCircle, Loader2 } from 'lucide-react';
import { useEffect, useState } from 'react';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';

type SessionState =
  | { status: 'loading'; url: null; error: null }
  | { status: 'ready'; url: string; error: null }
  | { status: 'error'; url: null; error: string };

export function AgentFrame() {
  const [session, setSession] = useState<SessionState>({
    status: 'loading',
    url: null,
    error: null,
  });

  useEffect(() => {
    let cancelled = false;

    async function createSession() {
      try {
        const response = await fetch('/api/agent-session', {
          method: 'POST',
        });
        const payload = (await response.json()) as { url?: string; error?: string };

        if (!response.ok || !payload.url) {
          throw new Error(payload.error ?? 'Could not create an agent session.');
        }

        if (!cancelled) {
          setSession({ status: 'ready', url: payload.url, error: null });
        }
      } catch (caught) {
        if (!cancelled) {
          setSession({
            status: 'error',
            url: null,
            error: caught instanceof Error ? caught.message : 'Could not create an agent session.',
          });
        }
      }
    }

    createSession();

    return () => {
      cancelled = true;
    };
  }, []);

  if (session.status === 'loading') {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <Loader2 className="size-4 animate-spin" />
          Opening agent session...
        </div>
      </div>
    );
  }

  if (session.status === 'error') {
    return (
      <Alert variant="destructive">
        <AlertCircle className="size-4" />
        <AlertTitle>Agent session failed</AlertTitle>
        <AlertDescription>{session.error}</AlertDescription>
      </Alert>
    );
  }

  return (
    <iframe
      title="SOC Analyst Agent"
      src={session.url}
      className="h-screen w-full border-0"
      allow="clipboard-read; clipboard-write; fullscreen"
      referrerPolicy="no-referrer"
    />
  );
}
