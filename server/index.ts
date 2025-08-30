import express from "express";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const port = parseInt(process.env.PORT || '5000', 10);

async function startServer() {
  // Serve static files from dist directory (for production)
  if (process.env.NODE_ENV === "production") {
    const distPath = path.resolve(__dirname, "../dist");
    app.use(express.static(distPath));
    
    // Handle client-side routing - serve index.html for all non-asset routes
    app.get('*', (req, res) => {
      if (req.path.includes('.')) {
        return res.status(404).send('Not found');
      }
      res.sendFile(path.join(distPath, 'index.html'));
    });
    
    app.listen(port, "0.0.0.0", () => {
      console.log(`Static server running on port ${port}`);
      console.log(`Serving files from: ${distPath}`);
    });
  } else {
    // Development mode - use Vite dev server
    const { setupVite } = await import("./vite.js");
    const { createServer } = await import("http");
    
    const server = createServer(app);
    await setupVite(app, server);
    
    server.listen({
      port,
      host: "0.0.0.0",
      reusePort: true,
    }, () => {
      console.log(`Development server running on port ${port}`);
    });
  }
}

startServer().catch(console.error);