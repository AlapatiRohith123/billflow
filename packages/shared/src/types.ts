export type ApiSuccess<TData> = {
  data: TData;
  meta?: Record<string, unknown>;
  requestId: string;
  success: true;
};

export type ApiFailure = {
  error: {
    code: string;
    message: string;
    details?: unknown;
  };
  requestId: string;
  success: false;
};

export type ApiResponse<TData> = ApiSuccess<TData> | ApiFailure;

export type HealthStatus = {
  environment: string;
  service: string;
  status: "ok";
  timestamp: string;
  version: string;
};
