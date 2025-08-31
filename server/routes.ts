import { Router } from "express";
import { IStorage } from "./storage.ts";
import { createBookingInquirySchema } from "../shared/schema.ts";

export function createRouter(storage: IStorage) {
  const router = Router();

  // Health check endpoint
  router.get("/health", (req, res) => {
    res.json({ status: "ok", timestamp: new Date().toISOString() });
  });

  // Create a new booking inquiry
  router.post("/api/booking-inquiries", async (req, res) => {
    try {
      // Validate request body using Zod schema
      const validatedData = createBookingInquirySchema.parse(req.body);
      
      // Create the booking inquiry
      const inquiry = await storage.createBookingInquiry(validatedData);
      
      res.status(201).json(inquiry);
    } catch (error: any) {
      if (error.name === "ZodError") {
        res.status(400).json({ 
          error: "Validation failed", 
          details: error.errors 
        });
      } else {
        console.error("Error creating booking inquiry:", error);
        res.status(500).json({ 
          error: "Failed to create booking inquiry" 
        });
      }
    }
  });

  // Get all booking inquiries
  router.get("/api/booking-inquiries", async (req, res) => {
    try {
      const inquiries = await storage.getAllBookingInquiries();
      res.json(inquiries);
    } catch (error) {
      console.error("Error fetching booking inquiries:", error);
      res.status(500).json({ 
        error: "Failed to fetch booking inquiries" 
      });
    }
  });

  // Get a specific booking inquiry
  router.get("/api/booking-inquiries/:id", async (req, res) => {
    try {
      const id = parseInt(req.params.id);
      if (isNaN(id)) {
        return res.status(400).json({ error: "Invalid inquiry ID" });
      }

      const inquiry = await storage.getBookingInquiry(id);
      if (!inquiry) {
        return res.status(404).json({ error: "Booking inquiry not found" });
      }

      res.json(inquiry);
    } catch (error) {
      console.error("Error fetching booking inquiry:", error);
      res.status(500).json({ 
        error: "Failed to fetch booking inquiry" 
      });
    }
  });

  // Update a booking inquiry
  router.patch("/api/booking-inquiries/:id", async (req, res) => {
    try {
      const id = parseInt(req.params.id);
      if (isNaN(id)) {
        return res.status(400).json({ error: "Invalid inquiry ID" });
      }

      // Validate partial update data
      const validatedData = createBookingInquirySchema.partial().parse(req.body);
      
      const updatedInquiry = await storage.updateBookingInquiry(id, validatedData);
      if (!updatedInquiry) {
        return res.status(404).json({ error: "Booking inquiry not found" });
      }

      res.json(updatedInquiry);
    } catch (error: any) {
      if (error.name === "ZodError") {
        res.status(400).json({ 
          error: "Validation failed", 
          details: error.errors 
        });
      } else {
        console.error("Error updating booking inquiry:", error);
        res.status(500).json({ 
          error: "Failed to update booking inquiry" 
        });
      }
    }
  });

  // Delete a booking inquiry
  router.delete("/api/booking-inquiries/:id", async (req, res) => {
    try {
      const id = parseInt(req.params.id);
      if (isNaN(id)) {
        return res.status(400).json({ error: "Invalid inquiry ID" });
      }

      const deleted = await storage.deleteBookingInquiry(id);
      if (!deleted) {
        return res.status(404).json({ error: "Booking inquiry not found" });
      }

      res.status(204).send();
    } catch (error) {
      console.error("Error deleting booking inquiry:", error);
      res.status(500).json({ 
        error: "Failed to delete booking inquiry" 
      });
    }
  });

  return router;
}