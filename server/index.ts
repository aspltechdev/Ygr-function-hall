import express from "express";
import cors from "cors";
import path from "path";
import { fileURLToPath } from "url";
import { z } from "zod";
import { storage } from "./storage";
import { insertBookingInquirySchema, ApiResponse } from "@shared/schema";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = Number(process.env.PORT) || 5000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// API Routes
app.get("/api/health", (req, res) => {
  res.json({ success: true, message: "Server is running" });
});

app.post("/api/booking-inquiries", async (req, res) => {
  try {
    const validatedData = insertBookingInquirySchema.parse(req.body);
    const bookingInquiry = await storage.createBookingInquiry(validatedData);
    
    const response: ApiResponse = {
      success: true,
      data: bookingInquiry,
      message: "Booking inquiry created successfully"
    };
    
    res.status(201).json(response);
  } catch (error) {
    console.error("Error creating booking inquiry:", error);
    
    const response: ApiResponse = {
      success: false,
      error: error instanceof z.ZodError ? "Invalid data provided" : "Failed to create booking inquiry"
    };
    
    res.status(400).json(response);
  }
});

app.get("/api/booking-inquiries", async (req, res) => {
  try {
    const bookingInquiries = await storage.getBookingInquiries();
    
    const response: ApiResponse = {
      success: true,
      data: bookingInquiries
    };
    
    res.json(response);
  } catch (error) {
    console.error("Error fetching booking inquiries:", error);
    
    const response: ApiResponse = {
      success: false,
      error: "Failed to fetch booking inquiries"
    };
    
    res.status(500).json(response);
  }
});

// Serve static files from the client build only if it exists
const clientBuildPath = path.join(__dirname, "..", "dist", "public");
import('fs').then((fs) => {
  if (fs.existsSync(clientBuildPath)) {
    app.use(express.static(clientBuildPath));
    
    // Handle client-side routing - serve index.html for all non-API routes
    app.get(/^(?!\/api).*/, (req, res) => {
      const indexPath = path.join(clientBuildPath, "index.html");
      if (fs.existsSync(indexPath)) {
        res.sendFile(indexPath);
      } else {
        res.status(404).send('Frontend build not found. Please run the build process.');
      }
    });
  } else {
    // Fallback message when build doesn't exist
    app.get(/^(?!\/api).*/, (req, res) => {
      res.send(`
        <h1>YGR Function Hall - Development Mode</h1>
        <p>Frontend build not found. The API server is running on port ${PORT}.</p>
        <p>Available endpoints:</p>
        <ul>
          <li><a href="/api/health">GET /api/health</a> - Health check</li>
          <li>POST /api/booking-inquiries - Create booking inquiry</li>
          <li><a href="/api/booking-inquiries">GET /api/booking-inquiries</a> - Get all booking inquiries</li>
        </ul>
      `);
    });
  }
}).catch((error) => {
  console.error('Error setting up static file serving:', error);
});

// Error handling middleware
app.use((err: any, req: express.Request, res: express.Response, next: express.NextFunction) => {
  console.error("Unhandled error:", err);
  res.status(500).json({
    success: false,
    error: "Internal server error"
  });
});

// Start server
app.listen(PORT, "0.0.0.0", () => {
  console.log(`🚀 Server running on port ${PORT}`);
  console.log(`📱 Frontend: http://localhost:${PORT}`);
  console.log(`🔌 API: http://localhost:${PORT}/api`);
});