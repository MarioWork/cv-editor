// An expected failure: its message is meant for the person using the editor.
export class HttpError extends Error {
  readonly statusCode: number;

  constructor(statusCode: number, message: string) {
    super(message);
    this.name = 'HttpError';
    this.statusCode = statusCode;
  }
}

export class BadRequestError extends HttpError {
  constructor(message: string) {
    super(400, message);
  }
}

export class MethodNotAllowedError extends HttpError {
  constructor() {
    super(405, 'Method not allowed');
  }
}
