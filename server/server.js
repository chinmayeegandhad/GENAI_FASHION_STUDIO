import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import designRoutes from "./routes/designRoutes.js";
import modelRoutes from "./routes/modelRoutes.js";
import { notFoundHandler, errorHandler } from "./middleware/errorHandler.js";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Health check route
app.get("/api/health", (req, res) => {
  res.json({
    status: "ok",
    message: "AI Fashion Designer Backend is running!",
    timestamp: new Date().toISOString()
  });
});

// Fashion Design Routes
app.use("/api/design", designRoutes);
app.use("/api/model", modelRoutes);

// Error Handling
app.use(notFoundHandler);
app.use(errorHandler);

// Start server
app.listen(PORT, () => {
  console.log(`[Server] Running on http://localhost:${PORT}`);
});
