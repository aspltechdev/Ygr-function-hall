import express from "express";
import cors from "cors";
import path from "path";
import { fileURLToPath } from "url";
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
  // Development mode - just API endpoints
  app.get("/", (req, res) => {
    res.json({ 
      message: "YGR Function Hall API Server is running",
      frontend: "Please access the frontend at the correct development URL",
      api: `http://localhost:${PORT}/api`
    });
  });
}

app.listen(PORT, "0.0.0.0", () => {
  console.log(`🚀 Server is running on port ${PORT}`);
  console.log(`📍 API available at http://localhost:${PORT}/api`);
  if (process.env.NODE_ENV === "production") {
    console.log(`🌐 Frontend available at http://localhost:${PORT}`);
  }
});