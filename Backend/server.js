import dotenv from "dotenv";
dotenv.config({ path: "./.env" });

console.log("ENV KEY:", process.env.OPENAI_API_KEY);

// ⬇️ ALL imports AFTER dotenv
import express from "express";
import cors from "cors";
import connectDB from "./config/db.js";

import authRoutes from "./routes/authRoutes.js";
import jobRoutes from "./routes/jobRoutes.js";
import newsRoutes from "./routes/newsRoutes.js";
import eventRoutes from "./routes/eventRoutes.js";
import promotionRoutes from "./routes/promotionRoutes.js";
import businessRoutes from "./routes/businessRoutes.js";

connectDB();

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api/auth", authRoutes);
app.use("/api/job", jobRoutes);
app.use("/api/news", newsRoutes);
app.use("/api/event", eventRoutes);
app.use("/api/promotion", promotionRoutes);
app.use("/api/business", businessRoutes);

app.use("/uploads", express.static("uploads"));

app.listen(process.env.PORT || 5000, () => {
  console.log("Server Running...");
});