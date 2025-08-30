import { Router } from "express";
import { z } from "zod";
import { storage } from "./storage.js";
import { insertBookingInquirySchema, insertUserSchema } from "../shared/schema.js";

const router = Router();

// Booking Inquiry Routes
router.post("/booking-inquiries", async (req, res) => {
  try {
    const validatedData = insertBookingInquirySchema.parse(req.body);
    const inquiry = await storage.createBookingInquiry(validatedData);
    
    res.status(201).json({
      success: true,
      data: inquiry,
      message: "Booking inquiry submitted successfully"
    });
  } catch (error) {
    if (error instanceof z.ZodError) {
      res.status(400).json({
        success: false,
        message: "Validation error",
        errors: error.errors
      });
    } else {
      console.error("Error creating booking inquiry:", error);
      res.status(500).json({
        success: false,
        message: "Internal server error"
      });
    }
  }
});

router.get("/booking-inquiries", async (req, res) => {
  try {
    const inquiries = await storage.getBookingInquiries();
    res.json({
      success: true,
      data: inquiries
    });
  } catch (error) {
    console.error("Error fetching booking inquiries:", error);
    res.status(500).json({
      success: false,
      message: "Internal server error"
    });
  }
});

router.get("/booking-inquiries/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const inquiry = await storage.getBookingInquiryById(id);
    
    if (!inquiry) {
      return res.status(404).json({
        success: false,
        message: "Booking inquiry not found"
      });
    }
    
    res.json({
      success: true,
      data: inquiry
    });
  } catch (error) {
    console.error("Error fetching booking inquiry:", error);
    res.status(500).json({
      success: false,
      message: "Internal server error"
    });
  }
});

router.patch("/booking-inquiries/:id/status", async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body;
    
    const validStatus = z.enum(["pending", "confirmed", "rejected", "completed"]).parse(status);
    const inquiry = await storage.updateBookingInquiryStatus(id, validStatus);
    
    if (!inquiry) {
      return res.status(404).json({
        success: false,
        message: "Booking inquiry not found"
      });
    }
    
    res.json({
      success: true,
      data: inquiry,
      message: "Status updated successfully"
    });
  } catch (error) {
    if (error instanceof z.ZodError) {
      res.status(400).json({
        success: false,
        message: "Invalid status value"
      });
    } else {
      console.error("Error updating booking inquiry status:", error);
      res.status(500).json({
        success: false,
        message: "Internal server error"
      });
    }
  }
});

// Health check endpoint
router.get("/health", (req, res) => {
  res.json({ 
    success: true, 
    message: "YGR Function Hall API is healthy",
    timestamp: new Date().toISOString()
  });
});

export default router;