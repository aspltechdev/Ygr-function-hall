import { z } from "zod";

// Form validation schema for booking inquiries
export const insertBookingInquirySchema = z.object({
  firstName: z.string().min(1, "First name is required"),
  lastName: z.string().min(1, "Last name is required"),
  email: z.string().email("Please enter a valid email address"),
  phone: z.string().min(10, "Please enter a valid phone number"),
  eventDate: z.string().min(1, "Event date is required"),
  eventType: z.string().min(1, "Event type is required"),
  guestCount: z.number().min(1, "Guest count must be at least 1"),
  message: z.string().optional(),
});

export type InsertBookingInquiry = z.infer<typeof insertBookingInquirySchema>;
