import { BookingInquiry, InsertBookingInquiry, ApiResponse } from "@shared/schema";

export interface IStorage {
  // Booking Inquiries
  createBookingInquiry(data: InsertBookingInquiry): Promise<BookingInquiry>;
  getBookingInquiries(): Promise<BookingInquiry[]>;
  getBookingInquiryById(id: string): Promise<BookingInquiry | null>;
  updateBookingInquiryStatus(id: string, status: string): Promise<BookingInquiry | null>;
  deleteBookingInquiry(id: string): Promise<boolean>;
}

export class MemStorage implements IStorage {
  private bookingInquiries: BookingInquiry[] = [];
  private idCounter = 0;

  async createBookingInquiry(data: InsertBookingInquiry): Promise<BookingInquiry> {
    const id = `booking_${++this.idCounter}_${Date.now()}`;
    const bookingInquiry: BookingInquiry = {
      id,
      ...data,
      specialRequests: data.specialRequests || null,
      status: data.status || "pending",
      createdAt: new Date(),
    };
    
    this.bookingInquiries.push(bookingInquiry);
    return bookingInquiry;
  }

  async getBookingInquiries(): Promise<BookingInquiry[]> {
    return [...this.bookingInquiries].sort((a, b) => 
      new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
    );
  }

  async getBookingInquiryById(id: string): Promise<BookingInquiry | null> {
    return this.bookingInquiries.find(inquiry => inquiry.id === id) || null;
  }

  async updateBookingInquiryStatus(id: string, status: string): Promise<BookingInquiry | null> {
    const index = this.bookingInquiries.findIndex(inquiry => inquiry.id === id);
    if (index === -1) return null;
    
    this.bookingInquiries[index] = {
      ...this.bookingInquiries[index],
      status,
    };
    
    return this.bookingInquiries[index];
  }

  async deleteBookingInquiry(id: string): Promise<boolean> {
    const index = this.bookingInquiries.findIndex(inquiry => inquiry.id === id);
    if (index === -1) return false;
    
    this.bookingInquiries.splice(index, 1);
    return true;
  }
}

export const storage = new MemStorage();