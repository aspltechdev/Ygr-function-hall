import express from "express";
import cors from "cors";
import path from "path";
import { fileURLToPath } from "url";
import { spawn } from "child_process";
import apiRoutes from "./routes.js";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// API Routes
app.use("/api", apiRoutes);

// Serve static files from the client build (for production)
if (process.env.NODE_ENV === "production") {
  const staticPath = path.join(__dirname, "public");
  app.use(express.static(staticPath));
  
  app.get("*", (req, res) => {
    res.sendFile(path.join(staticPath, "index.html"));
  });
} else {
  // Development mode - start frontend dev server
  console.log("🚀 Starting frontend development server...");
  
  const viteProcess = spawn('npx', ['vite', '--config', 'vite.config.ts'], {
    stdio: 'inherit',
    cwd: process.cwd()
  });

  viteProcess.on('error', (error) => {
    console.error('❌ Failed to start frontend server:', error);
  });

  // API fallback route
  app.get("/", (req, res) => {
    res.json({ 
      message: "YGR Function Hall Full-Stack Application",
      status: "Both servers running",
      api: `http://localhost:${PORT}/api`,
      frontend: "http://localhost:5173",
      note: "Access your website at http://localhost:5173"
    });
  });

  // Cleanup on exit
  process.on('SIGINT', () => {
    console.log('\n🛑 Shutting down servers...');
    viteProcess.kill();
    process.exit();
  });
}

app.listen(PORT, "0.0.0.0", () => {
  console.log(`🚀 Server is running on port ${PORT}`);
  console.log(`📍 API available at http://localhost:${PORT}/api`);
  if (process.env.NODE_ENV === "production") {
    console.log(`🌐 Frontend available at http://localhost:${PORT}`);
  } else {
    console.log(`🌐 Frontend available at http://localhost:5173`);
  }
});