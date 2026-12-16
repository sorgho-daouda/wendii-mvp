export class NotFoundError extends Error {
  readonly statusCode = 404;
  readonly code = 'NOT_FOUND';
  constructor(message: string) {
    super(message);
    this.name = 'NotFoundError';
  }
}

export class ChainBrokenError extends Error {
  readonly statusCode = 500;
  readonly code = 'CHAIN_BROKEN';
  constructor(
    message: string,
    public readonly brokenAtId: string | null = null,
  ) {
    super(message);
    this.name = 'ChainBrokenError';
  }
}