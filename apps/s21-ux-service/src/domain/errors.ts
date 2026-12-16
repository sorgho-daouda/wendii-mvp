export class NotFoundError extends Error {
  readonly statusCode = 404;
  readonly code = 'NOT_FOUND';
  constructor(message: string) {
    super(message);
    this.name = 'NotFoundError';
  }
}

export class UpstreamError extends Error {
  readonly statusCode = 502;
  readonly code = 'UPSTREAM_ERROR';
  constructor(message: string) {
    super(message);
    this.name = 'UpstreamError';
  }
}