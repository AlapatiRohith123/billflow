export class ApiError extends Error {
  public readonly code: string;
  public readonly details?: unknown;
  public readonly statusCode: number;

  public constructor(params: {
    code: string;
    details?: unknown;
    message: string;
    statusCode: number;
  }) {
    super(params.message);
    this.code = params.code;
    this.details = params.details;
    this.statusCode = params.statusCode;
  }
}
