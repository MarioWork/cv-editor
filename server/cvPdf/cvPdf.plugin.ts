import type { Plugin } from 'vite';
import { createEndpoint } from '../lib/endpoint.ts';
import { readCvBody } from '../lib/readCvBody.ts';
import { createCvPdf } from './cvPdf.service.ts';

// POST /__pdf with a CV answers it as a PDF.
export function cvPdfPlugin(): Plugin {
  return createEndpoint({
    name: 'cv-pdf-endpoint',
    url: '/__pdf',
    handlers: {
      POST: async (request, response) => {
        const pdf = await createCvPdf(await readCvBody(request), `http://${request.headers.host}/`);

        response.setHeader('Content-Type', 'application/pdf');
        response.setHeader('Cache-Control', 'no-store');
        response.end(Buffer.from(pdf));
      },
    },
  });
}
