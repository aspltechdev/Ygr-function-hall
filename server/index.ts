import express from "express";
import cors from "cors";
import { fileURLToPath } from "url";
import path from "path";
import fs from "fs";
import { MemStorage } from "./storage.js";
import { createRouter } from "./routes.js";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const app = express();
const port = parseInt(process.env.PORT || "5000");

// Create storage instance
const storage = new MemStorage();

// Middleware
app.use(cors());
app.use(express.json({ limit: "10mb" }));
app.use(express.urlencoded({ extended: true }));

// API routes
app.use(createRouter(storage));

// Check if we're in production or development
const prodDir = path.resolve(__dirname, "..", "dist", "public");
const isProduction = fs.existsSync(prodDir);

// Setup serving based on environment
async function setupServing() {
  if (isProduction) {
    // Serve static files from the production build
    app.use(express.static(prodDir));
    
    // SPA fallback - serve index.html for all non-API routes
    app.get("*", (req, res) => {
      if (!req.path.startsWith("/api")) {
        res.sendFile(path.resolve(prodDir, "index.html"));
      }
    });
  } else {
    // Development mode - use Vite dev server
    try {
      const { createServer } = await import("vite");
      
      const vite = await createServer({
        server: { middlewareMode: true },
        appType: "spa",
        root: path.resolve(__dirname, ".."),
        configFile: path.resolve(__dirname, "..", "vite.config.ts"),
      });
      
      app.use(vite.ssrFixStacktrace);
      app.use(vite.middlewares);
    } catch (error) {
      console.error("Failed to start Vite dev server:", error);
      console.log("Falling back to basic static serving...");
      
      // Fallback - serve from client directory if Vite fails
      const clientDir = path.resolve(__dirname, "..", "client");
      if (fs.existsSync(clientDir)) {
        app.use(express.static(clientDir));
      }
    }
  }
}

// Error handling middleware
app.use((err: any, req: express.Request, res: express.Response, next: express.NextFunction) => {
  console.error("Server error:", err);
  res.status(500).json({ error: "Internal server error" });
});

// Start the server
async function startServer() {
  await setupServing();
  
  app.listen(port, "0.0.0.0", () => {
    console.log(`🚀 Server running on http://localhost:${port}`);
    console.log(`📝 Environment: ${process.env.NODE_ENV || "development"}`);
    console.log(`📁 Mode: ${isProduction ? "production" : "development"}`);
  });
}

startServer().catch(console.error);