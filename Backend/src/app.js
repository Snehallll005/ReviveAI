import express from "express";
import cors from "cors";
import authRoutes from "./routes/authRoutes.js";
import aiRoutes from "./routes/aiRoutes.js";

const app = express();

app.use(cors());
app.use(express.json());

app.get("/health", (_req, res) => {
  res.json({ status: "ok", service: "reviveai-backend" });
});

app.use("/api/auth", authRoutes);
app.use("/api", aiRoutes);

export default app;
