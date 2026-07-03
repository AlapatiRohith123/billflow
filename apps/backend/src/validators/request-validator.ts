import type { RequestHandler } from "express";
import type { ZodType } from "zod";

export function validateRequest(schema: {
  body?: ZodType;
  params?: ZodType;
  query?: ZodType;
}): RequestHandler {
  return (request, _response, next) => {
    if (schema.body) {
      request.body = schema.body.parse(request.body);
    }

    if (schema.params) {
      request.params = schema.params.parse(request.params) as Record<string, string>;
    }

    if (schema.query) {
      request.query = schema.query.parse(request.query) as typeof request.query;
    }

    next();
  };
}
