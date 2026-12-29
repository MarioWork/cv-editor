import { readFile } from 'node:fs/promises';
import path from 'node:path';
import type { CvDocument } from '../../src/types/models/index.ts';
import { writeAtomically } from '../lib/writeAtomically.ts';

// The saved CV, and the only source of truth. Save writes it; builds bundle it.
export const CV_FILE_PATH = path.resolve(import.meta.dirname, '../../data/cv.json');

export async function readCvFile(filePath = CV_FILE_PATH): Promise<string> {
  return readFile(filePath, 'utf8');
}

export async function writeCvFile(cvDocument: CvDocument, filePath = CV_FILE_PATH): Promise<void> {
  await writeAtomically(filePath, `${JSON.stringify(cvDocument, null, 2)}\n`);
}
