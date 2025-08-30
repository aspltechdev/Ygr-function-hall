import { pgTable, uuid, text, varchar, timestamp, integer, date, boolean } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

// Booking inquiries table
export const bookingInquiries = pgTable("booking_inquiries", {
  id: uuid("id").primaryKey().defaultRandom(),
  // Personal Information
  fullName: varchar("full_name", { length: 100 }).notNull(),
  email: varchar("email", { length: 255 }).notNull(),
  phone: varchar("phone", { length: 20 }).notNull(),
  
  // Event Details
  eventType: varchar("event_type", { length: 50 }).notNull(),
  eventDate: date("event_date").notNull(),
  guestCount: integer("guest_count").notNull(),
  
  // Additional Details
  message: text("message"),
  specialRequirements: text("special_requirements"),
  
  // Status and timestamps
  status: varchar("status", { length: 20 }).notNull().default("pending"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

// Users table (for future authentication if needed)
export const users = pgTable("users", {
  id: uuid("id").primaryKey().defaultRandom(),
  email: varchar("email", { length: 255 }).unique().notNull(),
  name: varchar("name", { length: 100 }).notNull(),
  phone: varchar("phone", { length: 20 }),
  isAdmin: boolean("is_admin").default(false).notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

// Zod schemas for validation
export const insertBookingInquirySchema = createInsertSchema(bookingInquiries).omit({
  id: true,
  createdAt: true,
  updatedAt: true,
}).extend({
  eventDate: z.string().transform((str) => new Date(str)),
  guestCount: z.number().min(1).max(1000),
  eventType: z.enum(["wedding", "reception", "corporate", "birthday", "engagement", "cultural"]),
});

export const insertUserSchema = createInsertSchema(users).omit({
  id: true,
  createdAt: true,
  updatedAt: true,
  isAdmin: true,
});

// TypeScript types
export type BookingInquiry = typeof bookingInquiries.$inferSelect;
export type InsertBookingInquiry = z.infer<typeof insertBookingInquirySchema>;
export type User = typeof users.$inferSelect;
export type InsertUser = z.infer<typeof insertUserSchema>;