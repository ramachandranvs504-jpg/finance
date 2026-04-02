import express, { Request, Response } from "express";
import cors from "cors";
import helmet from "helmet";
import swaggerUi from "swagger-ui-express";
import swaggerSpec from "./config/swagger";
import { connectDB } from "./config/database";
import config from "./config";
import { errorHandler, notFoundHandler } from "./middlewares/errorHandler";
import userRoutes from "./routes/userRoutes";
import recordRoutes from "./routes/recordRoutes";

const app = express();

/**
 * Security & Parsing Middleware
 */
app.use(helmet()); // Security headers
app.use(cors()); // Enable CORS
app.use(express.json()); // Parse JSON bodies
app.use(express.urlencoded({ extended: true }));

/**
 * Swagger API Documentation
 */
app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerSpec));

/**
 * Health check endpoint
 */
app.get("/health", (req: Request, res: Response) => {
  res.json({
    status: "ok",
    timestamp: new Date().toISOString(),
    uptime: process.uptime(),
  });
});

/**
 * API Routes
 */
app.use("/api/users", userRoutes);
app.use("/api/records", recordRoutes);

/**
 * Welcome endpoint
 */
app.get("/api", (req: Request, res: Response) => {
  res.json({
    message: "Finance Dashboard API",
    version: "1.0.0",
    documentation: "/api-docs",
    endpoints: {
      auth: "/api/users/login",
      users: "/api/users",
      records: "/api/records",
      dashboard: "/api/records/dashboard/*",
    },
  });
});

/**
 * Error Handling Middleware
 * These must be last
 */
app.use(notFoundHandler);
app.use(errorHandler);

/**
 * Start Server
 */
export async function startServer() {
  try {
    // Connect to database
    await connectDB();

    // Start listening
    const server = app.listen(config.port, () => {
      console.log(`
╔════════════════════════════════════════════════════════╗
║    Finance Dashboard Backend Server Started          ║
║                                                      ║
║    Port: ${config.port}                                 ║
║    Environment: ${config.nodeEnv}                       ║
║    MongoDB: ${config.mongodbUri.substring(0, 40)}...   ║
╚════════════════════════════════════════════════════════╝
      `);
    });

    // Handle graceful shutdown
    process.on("SIGTERM", () => {
      console.log("SIGTERM received. Shutting down gracefully...");
      server.close(() => {
        console.log("Server closed");
        process.exit(0);
      });
    });

    return server;
  } catch (error) {
    console.error("Failed to start server:", error);
    process.exit(1);
  }
}

export default app;
