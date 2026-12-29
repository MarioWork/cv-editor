import type { Cv, CvDocument } from '@app-types/models';
import { isCvDocument } from './cvShapeUtils';
import { DEFAULT_STYLE } from './cvStyleUtils';

export const INVALID_DOCUMENT_MESSAGE = 'This file is not a valid CV for this editor.';

export function findInfoValue({ info }: Cv, name: string): string | undefined {
  return info.find(({ label }) => label.trim().toLowerCase() === name)?.value;
}

// Checks a parsed JSON value and fills in style fields added since it was saved.
export function parseDocument(value: unknown): CvDocument {
  if (!isCvDocument(value)) throw new Error(INVALID_DOCUMENT_MESSAGE);

  return { version: 1, cv: structuredClone(value.cv), style: { ...DEFAULT_STYLE, ...value.style } };
}

export async function readDocumentFile(file: File): Promise<CvDocument> {
  return parseDocument(JSON.parse(await file.text()));
}
