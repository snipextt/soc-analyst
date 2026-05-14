'use client';

/**
 * Template only. Bench does not import this file or patch your layout.
 * Adapt it with the wacht-nextjs-patterns skill after checking Docs MCP.
 */

import type { ReactNode } from 'react';
import { DeploymentInitialized, DeploymentProvider } from '@wacht/nextjs';

export function WachtProvider({ children }: { children: ReactNode }) {
  return (
    <DeploymentProvider publicKey={process.env.NEXT_PUBLIC_WACHT_PUBLISHABLE_KEY!}>
      <DeploymentInitialized>{children}</DeploymentInitialized>
    </DeploymentProvider>
  );
}
