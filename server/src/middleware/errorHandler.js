import { ZodError } from "zod";
import { ApiError } from "../utils/ApiError.js";

export function errorHandler(err, req, res, next) {
  if (err instanceof ZodError) {
    const message = err.errors.map((e) => e.message).join("; ") || "Invalid request";
    return res.status(400).json({ error: message });
  }

  const statusCode = err instanceof ApiError ? err.statusCode : 500;
  const message = err instanceof ApiError ? err.message : "Internal Server Error";

  if (statusCode >= 500) {
    console.error(err);
  }

  res.status(statusCode).json({
    error: message,
  });
}
