import type { Plugin } from 'vite';
import { createEndpoint } from '../lib/endpoint.ts';
import { readCvBody } from '../lib/readCvBody.ts';
import { readCvFile, writeCvFile } from './cvFile.service.ts';

const NO_CONTENT_STATUS = 204;

// GET /__cv reads data/cv.json, PUT /__cv replaces it.
export function cvFilePlugin(): Plugin {
  return createEndpoint({
    name: 'cv-file-endpoint',
    url: '/__cv',
    handlers: {
      GET: async (_request, response) => {
        const text = await readCvFile();

        response.setHeader('Content-Type', 'application/json');
        response.setHeader('Cache-Control', 'no-store');
        response.end(text);
      },
      PUT: async (request, response) => {
        await writeCvFile(await readCvBody(request));

        response.statusCode = NO_CONTENT_STATUS;
        response.end();
      },
    },
  });
}
