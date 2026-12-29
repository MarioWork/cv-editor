import type { CvDocument } from '@app-types/models';

// The minimum that makes a parsed JSON value a CV of this editor. Shared with the dev server (server/), which loads
// it outside the app's aliases: keep this file free of runtime imports.
export function isCvDocument(value: unknown): value is CvDocument {
  const candidate = value as Partial<CvDocument> | null | undefined;

  return candidate?.version === 1 && Array.isArray(candidate.cv?.sections);
}
