import type { IncomingMessage } from 'node:http';
import type { CvDocument } from '../../src/types/models/index.ts';
import { isCvDocument } from '../../src/common/utils/cvShapeUtils.ts';
import { BadRequestError } from './httpErrors.ts';

function parseJson(text: string): unknown {
  try {
    return JSON.parse(text);
  } catch {
    throw new BadRequestError('The request is not valid JSON.');
  }
}

// Every endpoint that takes a body takes a whole CV, so it is checked once, here.
export async function readCvBody(request: IncomingMessage): Promise<CvDocument> {
  const chunks: Buffer[] = [];

  for await (const chunk of request) chunks.push(chunk as Buffer);

  const value = parseJson(Buffer.concat(chunks).toString('utf8'));

  if (!isCvDocument(value)) throw new BadRequestError('Not a valid CV document.');

  return value;
}
