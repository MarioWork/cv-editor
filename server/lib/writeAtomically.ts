import { randomUUID } from 'node:crypto';
import { rename, rm, writeFile } from 'node:fs/promises';

// Write-then-rename, so a failed write never leaves a half-written file under its final name. Each write has its own
// temp file: two quick saves must not share one.
export async function writeAtomically(finalPath: string, text: string): Promise<void> {
  const temporaryPath = `${finalPath}.${randomUUID()}.tmp`;

  try {
    await writeFile(temporaryPath, text, 'utf8');
    await rename(temporaryPath, finalPath);
  } catch (error) {
    await rm(temporaryPath, { force: true });

    throw error;
  }
}
