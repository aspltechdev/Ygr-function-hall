import { z } from 'zod';

// Booking inquiry schema
export const bookingInquirySchema = z.object({
  id: z.string(),
  name: z.string().min(1, 'Name is required'),
  email: z.string().email('Invalid email address'),
  phone: z.string().min(10, 'Phone number must be at least 10 digits'),
  eventType: z.string().min(1, 'Event type is required'),
  eventDate: z.string().min(1, 'Event date is required'),
  guestCount: z.number().min(1, 'Guest count must be at least 1'),
  message: z.string().optional(),
  createdAt: z.date().default(() => new Date()),
});

export type BookingInquiry = z.infer<typeof bookingInquirySchema>;

// Insert schema for new bookings (excluding auto-generated fields)
export const insertBookingInquirySchema = bookingInquirySchema.omit({ 
  id: true, 
  createdAt: true 
});

export type InsertBookingInquiry = z.infer<typeof insertBookingInquirySchema>;