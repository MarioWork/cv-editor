import type { IncomingMessage } from 'node:http';
import { Readable } from 'node:stream';
import { BadRequestError } from './httpErrors.ts';
import { readCvBody } from './readCvBody.ts';

const requestWith = (body: string) => Readable.from([Buffer.from(body)]) as IncomingMessage;

describe('readCvBody', () => {
  it('returns the CV that was sent', async () => {
    const cvDocument = { version: 1, cv: { sections: [] } };

    await expect(readCvBody(requestWith(JSON.stringify(cvDocument)))).resolves.toEqual(cvDocument);
  });

  it.each(['not json', '{}', 'null', '{"version":1,"cv":{}}'])('refuses %s', async (body) => {
    await expect(readCvBody(requestWith(body))).rejects.toBeInstanceOf(BadRequestError);
  });
});
