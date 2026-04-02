import { Request, Response, NextFunction } from "express";
import { AppError } from "../utils/errors";
import { errorResponse } from "../utils/response";

/**
 * Central error handler middleware
 * Must be the last middleware in the chain
 */
export function errorHandler(
  err: Error | AppError,
  req: Request,
  res: Response,
  next: NextFunction
) {
  console.error("Error:", err);

  // Handle custom application errors
  if (err instanceof AppError) {
    return res.status(err.statusCode).json(
      errorResponse(err.message, err.statusCode)
    );
  }

  // Handle Mongoose validation errors
  if ((err as any).name === "ValidationError") {
    const message = Object.values((err as any).errors)
      .map((e: any) => e.message)
      .join(", ");
    return res.status(400).json(errorResponse(message, 400));
  }

  // Handle Mongoose duplicate key errors
  if ((err as any).code === 11000) {
    const field = Object.keys((err as any).keyValue)[0];
    return res.status(400).json(
      errorResponse(`${field} already exists`, 400)
    );
  }

  // Handle JWT errors
  if ((err as any).name === "JsonWebTokenError") {
    return res.status(401).json(
      errorResponse("Invalid token", 401)
    );
  }

  if ((err as any).name === "TokenExpiredError") {
    return res.status(401).json(
      errorResponse("Token expired", 401)
    );
  }

  // Handle generic errors
  const message = err.message || "Internal server error";
  const statusCode = (err as any).statusCode || 500;

  res.status(statusCode).json(errorResponse(message, statusCode));
}

/**
 * 404 Not Found handler
 */
export function notFoundHandler(req: Request, res: Response) {
  res.status(404).json(
    errorResponse(`Route ${req.originalUrl} not found`, 404)
  );
}
