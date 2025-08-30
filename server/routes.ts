import { Router } from "express";
import { z } from "zod";
import { storage } from "./storage";
import { insertBookingInquirySchema, ApiResponse } from "@shared/schema";

const router = Router();

// Health check
router.get("/api/health", (req, res) => {
  res.json({ success: true, message: "Server is running" });
});

// Create booking inquiry
router.post("/api/booking-inquiries", async (req, res) => {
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

// Get all booking inquiries
router.get("/api/booking-inquiries", async (req, res) => {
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

// Temporarily disabled parameterized routes due to path-to-regexp error
// TODO: Re-enable these routes once the issue is resolved

export default router;