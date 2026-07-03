export const isNonEmptyString = (value: unknown): value is string =>
  typeof value === "string" && value.trim().length > 0;

export const toIsoTimestamp = (date: Date = new Date()): string => date.toISOString();
