/**
 * Wacht contract wrapper template.
 *
 * This file is generated for AI-assisted development. It is not imported
 * anywhere by Bench. Move/adapt it into a server-only module after reading
 * the active Wacht skill and Wacht Docs MCP pages for this framework.
 */

export type WachtRuntimeContract = {
  framework: string;
  deploymentId: string;
  deploymentMode: string;
  backendHost: string;
  frontendHost: string;
  openApiUrl: string;
};

export function readWachtRuntimeContract(env: Record<string, string | undefined> = process.env): WachtRuntimeContract {
  return {
    framework: 'Next.js',
    deploymentId: env.WACHT_DEPLOYMENT_ID ?? '',
    deploymentMode: env.WACHT_DEPLOYMENT_MODE ?? '',
    backendHost: env.WACHT_BACKEND_HOST ?? '',
    frontendHost: env.WACHT_FRONTEND_HOST ?? '',
    openApiUrl: env.WACHT_OPENAPI_URL ?? 'https://wacht.dev/docs/openapi/platform-api.json',
  };
}

export function assertWachtRuntimeContract(contract = readWachtRuntimeContract()): WachtRuntimeContract {
  const missing = Object.entries(contract)
    .filter(([key, value]) => key !== 'framework' && key !== 'openApiUrl' && !value)
    .map(([key]) => key);

  if (missing.length) {
    throw new Error(`Missing Wacht runtime config: ${missing.join(', ')}`);
  }

  return contract;
}
