import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import morgan from "morgan";
import helmet from "helmet";
import { errorHandler } from "./middleware/errorHandler";
import { logger } from "./middleware/logger";
import authRoutes from "./routes/auth";
import profileRoutes from "./routes/profile";
import swipeRoutes from "./routes/swipe";
import notificationRoutes from "./routes/notification";
import chatRoutes from "./routes/chat";
import { connectDB } from "./utils/db";

// Load environment variables
dotenv.config();

// Connect to MongoDB
connectDB();

const app = express();

app.use(express.json());
app.use(cors());
app.use(helmet());
app.use(morgan("combined", { stream: logger.stream }));

// Routes
app.use("/api/auth", authRoutes);
app.use("/api/profile", profileRoutes);
app.use("/api/swipe", swipeRoutes);
app.use("/api/notification", notificationRoutes);
app.use("/api/chat", chatRoutes);

// Error handler
app.use(errorHandler);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  logger.info(`Server running on port ${PORT}`);
});
