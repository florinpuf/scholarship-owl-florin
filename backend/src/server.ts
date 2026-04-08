import express from "express";
import cors from "cors";
import programRoutes from "./routes/programs.js";
import profileRoutes from "./routes/profiles.js";
import checklistRoutes from "./routes/checklists.js";

const app = express();
const PORT = process.env.PORT || 3001;

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use("/api/programs", programRoutes);
app.use("/api/profiles", profileRoutes);
app.use("/api/checklists", checklistRoutes);

// Health check
app.get("/api/health", (_req, res) => {
  return res.json({ status: "ok", timestamp: new Date().toISOString() });
});

// 404 handler
app.use((_req, res) => {
  return res.status(404).json({ error: "Route not found" });
});

// Error handler
app.use((err: any, _req: any, res: any, _next: any) => {
  console.error(err);
  return res.status(500).json({ error: "Internal server error" });
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
