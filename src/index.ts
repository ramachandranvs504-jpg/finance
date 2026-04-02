import { startServer } from "./app";

// Start the server
startServer().catch((error) => {
  console.error("Server startup failed:", error);
  process.exit(1);
});
