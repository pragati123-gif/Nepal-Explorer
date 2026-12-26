import "dotenv/config";
import express from "express";
import path from "node:path";
import cookieParser from "cookie-parser";
import cors from "cors";
import { UPLOAD_ROOT } from "./src/config/paths.js";
import destinationRoutes from "./src/routes/destinationRoutes.js";
import packageRoutes from "./src/routes/packageRoutes.js";
import authRoutes from "./src/routes/authRoutes.js";
import profileRoutes from "./src/routes/profileRoutes.js";
import userRoutes from "./src/routes/userRoutes.js";
import { authorize, protect } from "./src/middleware/authMiddleware.js";
import { logger } from "./src/middleware/logger.js";
import { notFound } from "./src/middleware/notFound.js";
import { errorHandler } from "./src/middleware/errorHandler.js";
import { initDb } from "./src/config/initDb.js";

const app = express();
const PORT = process.env.PORT || 8000;

app.use(
  cors({
    origin: process.env.CLIENT_URL || "http://localhost:5173",
    credentials: true,
  }),
);
app.use(express.json());
app.use(cookieParser());
app.use(logger);

app.use(
  "/uploads/avatars",
  express.static(path.join(UPLOAD_ROOT, "avatars"), { maxAge: "7d" }),
);

app.get("/", (req, res) => {
  res.send("Nepal Explorer backend says hello to you!");
});

app.get("/api/health", (req, res) => {
  res.json({
    status: "ok",
    message: "Server is healthy",
  });
});

app.get("/api/about", (req, res) => {
  res.json({
    project: "Nepal Explorer - Nepal Travel Booking Website",
    module: "ST5007CEM Web Development",
    version: "v1.0.0",
  });
});

app.use("/api/destinations", protect, destinationRoutes);
app.use("/api/packages", protect, packageRoutes);
app.use("/api/auth", authRoutes);
app.use("/api/profile", protect, profileRoutes);
app.use("/api/users", protect, authorize("admin"), userRoutes);

app.use(notFound);
app.use(errorHandler);

async function start() {
  try {
    await initDb();
    app.listen(PORT, () => {
      console.log(`Server started at ${PORT}`);
    });
  } catch (error) {
    console.error("Could not start the server: ", error.message);
    process.exit(1);
  }
}

start();
