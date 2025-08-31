import { pgTable, serial, text, integer, timestamp, boolean } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

// Booking inquiries table
export const bookingInquiries = pgTable("booking_inquiries", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  email: text("email").notNull(),
  phone: text("phone").notNull(),
  eventType: text("event_type").notNull(),
  eventDate: text("event_date").notNull(),
  guestCount: integer("guest_count").notNull(),
  budget: text("budget"),
  specialRequests: text("special_requests"),
  cateringRequired: boolean("catering_required").default(false),
  decorationRequired: boolean("decoration_required").default(false),
  photographyRequired: boolean("photography_required").default(false),
  createdAt: timestamp("created_at").defaultNow(),
  status: text("status").default("pending").notNull()
});

// Users table (for future use)
export const users = pgTable("users", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  email: text("email").notNull().unique(),
  phone: text("phone"),
  createdAt: timestamp("created_at").defaultNow()
});

// Create insert schemas
export const insertBookingInquirySchema = createInsertSchema(bookingInquiries).omit({
  id: true,
  createdAt: true
});

export const insertUserSchema = createInsertSchema(users).omit({
  id: true,
  createdAt: true
});

// Create types
export type InsertBookingInquiry = z.infer<typeof insertBookingInquirySchema>;
export type BookingInquiry = typeof bookingInquiries.$inferSelect;
export type InsertUser = z.infer<typeof insertUserSchema>;
export type User = typeof users.$inferSelect;

// Additional validation schemas for API endpoints
export const createBookingInquirySchema = insertBookingInquirySchema.extend({
  email: z.string().email("Please enter a valid email address"),
  phone: z.string().min(10, "Phone number must be at least 10 digits"),
  guestCount: z.number().min(1, "Guest count must be at least 1").max(2000, "Maximum capacity is 2000 guests"),
  eventDate: z.string().min(1, "Event date is required")
});