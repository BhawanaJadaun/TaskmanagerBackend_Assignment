import express from "express";
import dotenv from "dotenv";
import connectDB from "./config/db.js";
import authRoutes from "./routes/auth.routes.js";
import taskRoutes from "./routes/task.routes.js";

dotenv.config(); // ✅ MUST be first

const app = express();

// Debug log
console.log("Starting server...");
console.log("PORT:", process.env.PORT);

// Connect DB
connectDB();

// Middleware
app.use(express.json());

// Router We will add later
app.get("/", (req, res) => {
  res.send("API Running...");
});
app.use("/api/auth", authRoutes);
app.use("/api/tasks", taskRoutes);

// Port setup
const PORT = process.env.PORT || 4000;

// Start server
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});