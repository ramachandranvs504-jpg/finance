/**
 * API Response wrapper
 * Standardizes all API responses
 */
export interface ApiResponse<T> {
  success: boolean;
  statusCode: number;
  message: string;
  data?: T;
  timestamp: string;
}

/**
 * Wrap successful response
 */
export function successResponse<T>(
  data: T | null,
  message: string = "Success",
  statusCode: number = 200
): ApiResponse<T> {
  return {
    success: true,
    statusCode,
    message,
    data: data || undefined,
    timestamp: new Date().toISOString(),
  };
}

/**
 * Wrap error response
 */
export function errorResponse(
  message: string,
  statusCode: number = 500,
  data: any = null
): ApiResponse<null> {
  return {
    success: false,
    statusCode,
    message,
    data,
    timestamp: new Date().toISOString(),
  };
}
