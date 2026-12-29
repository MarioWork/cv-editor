import { mkdir, mkdtemp, readdir, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import path from 'node:path';
import type { CvDocument } from '../../src/types/models/index.ts';
import { readCvFile, writeCvFile } from './cvFile.service.ts';

const cvDocumentTitled = (infoTitle: string) =>
  ({ version: 1, cv: { infoTitle, sections: [] } }) as unknown as CvDocument;

let folder: string;

beforeEach(async () => {
  folder = await mkdtemp(path.join(tmpdir(), 'cv-file-'));
});

afterEach(async () => {
  await rm(folder, { recursive: true, force: true });
});

describe('writeCvFile', () => {
  it('replaces the file with readable JSON and leaves nothing else behind', async () => {
    const filePath = path.join(folder, 'cv.json');

    await writeCvFile(cvDocumentTitled('First'), filePath);
    await writeCvFile(cvDocumentTitled('Informação'), filePath);

    const text = await readCvFile(filePath);

    expect(text).toBe(`${JSON.stringify(cvDocumentTitled('Informação'), null, 2)}\n`);
    await expect(readdir(folder)).resolves.toEqual(['cv.json']);
  });

  it('removes its temp file when the write fails', async () => {
    const filePath = path.join(folder, 'cv.json');

    // A folder in the way: the final rename is refused.
    await mkdir(path.join(filePath, 'child'), { recursive: true });

    await expect(writeCvFile(cvDocumentTitled('First'), filePath)).rejects.toThrow();
    await expect(readdir(folder)).resolves.toEqual(['cv.json']);
  });
});
