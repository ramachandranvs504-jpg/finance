import jwt from "jsonwebtoken";
import config from "../config";

/**
 * Generate JWT token
 * @param payload - Data to encode in token
 * @param expiresIn - Token expiration time (default: JWT_EXPIRY from config)
 */
export function generateToken(payload: Record<string, any>, expiresIn: string = config.jwtExpiry): string {
  return jwt.sign(payload, config.jwtSecret, { expiresIn } as jwt.SignOptions);
}

/**
 * Verify JWT token
 * @param token - Token to verify
 */
export function verifyToken(token: string) {
  try {
    return jwt.verify(token, config.jwtSecret) as Record<string, any>;
  } catch (error) {
    throw new Error("Invalid token");
  }
}

/**
 * Extract token from Authorization header
 * @param authHeader - Authorization header value
 */
export function extractTokenFromHeader(authHeader: string | undefined): string | null {
  if (!authHeader) return null;
  const parts = authHeader.split(" ");
  if (parts.length !== 2 || parts[0] !== "Bearer") return null;
  return parts[1];
}
