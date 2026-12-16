export class NotFoundError extends Error {
  readonly statusCode = 404;
  readonly code = 'NOT_FOUND';
  constructor(message: string) {
    super(message);
    this.name = 'NotFoundError';
  }
}

export class ConflictError extends Error {
  readonly statusCode = 409;
  readonly code = 'CONFLICT';
  constructor(message: string) {
    super(message);
    this.name = 'ConflictError';
  }
}

export class AdapterError extends Error {
  readonly statusCode = 502;
  readonly code = 'ADAPTER_ERROR';
  constructor(message: string, public readonly adapterType: string) {
    super(message);
    this.name = 'AdapterError';
  }
}