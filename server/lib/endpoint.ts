import type { IncomingMessage, ServerResponse } from 'node:http';
import type { Plugin } from 'vite';
import { errorMessageOf } from '../../src/common/utils/errorUtils.ts';
import { HttpError, MethodNotAllowedError } from './httpErrors.ts';

type Handler = (request: IncomingMessage, response: ServerResponse) => Promise<void>;

type EndpointOptions = {
  name: string;
  url: string;
  // By HTTP method; any other method answers 405.
  handlers: Partial<Record<string, Handler>>;
};

const INTERNAL_ERROR_STATUS = 500;

// Failures answer { message }. Unexpected ones keep their real message too: only the person running the dev server
// can reach it, and they are the one who has to fix it.
function sendError(response: ServerResponse, error: unknown): void {
  response.statusCode = error instanceof HttpError ? error.statusCode : INTERNAL_ERROR_STATUS;
  response.setHeader('Content-Type', 'application/json');
  response.end(JSON.stringify({ message: errorMessageOf(error) }));
}

// A dev-only endpoint as a Vite plugin. The dev server listens on localhost, so only this machine can call it.
export function createEndpoint({ name, url, handlers }: EndpointOptions): Plugin {
  return {
    name,
    apply: 'serve',
    configureServer({ middlewares, config }) {
      const handle: Handler = async (request, response) => {
        try {
          const handler = handlers[request.method ?? ''];

          if (!handler) throw new MethodNotAllowedError();

          await handler(request, response);
        } catch (error: unknown) {
          if (!(error instanceof HttpError)) config.logger.error(`${name}: ${errorMessageOf(error)}`);

          sendError(response, error);
        }
      };

      middlewares.use(url, (request, response) => void handle(request, response));
    },
  };
}
