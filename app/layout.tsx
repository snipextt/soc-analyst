import { DeploymentInitialized, DeploymentProvider } from '@wacht/nextjs';
import type { Metadata } from 'next';
import './globals.css';
import { ThemeProvider } from "@/components/theme-provider";

export const metadata: Metadata = {
  title: 'SOC Analyst Agent',
  description: 'A Wacht-authenticated SOC analyst agent workspace.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <ThemeProvider>
          <DeploymentProvider publicKey={process.env.NEXT_PUBLIC_WACHT_PUBLISHABLE_KEY!}>
            <DeploymentInitialized>{children}</DeploymentInitialized>
          </DeploymentProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
