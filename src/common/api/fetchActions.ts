import type { ActionResultUtil } from '@app-types/utility';
import { errorMessageOf } from '@utils/errorUtils';

// The dev server answers failures as { message } (server/lib/endpoint.ts).
async function failureMessageOf(response: Response): Promise<string> {
  try {
    const { message } = (await response.json()) as { message?: string };

    if (message) return message;
  } catch {
    // Not JSON (a proxy or Vite's own error page): the status is all there is to say.
  }

  return `The server answered with an error (${response.status}).`;
}

// Sends JSON to the dev server. A refused or unreachable server is a failure to show, not an exception.
export async function fetchActions(url: string, method: string, data: unknown): Promise<ActionResultUtil<Response>> {
  try {
    const response = await fetch(url, {
      method,
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });

    if (!response.ok) return { success: false, error: await failureMessageOf(response) };

    return { success: true, data: response };
  } catch (error) {
    return { success: false, error: errorMessageOf(error) };
  }
}
