import type { BookingInquiry, InsertBookingInquiry, User, InsertUser } from "../shared/schema.js";

// Storage interface
export interface IStorage {
  // Booking inquiries
  createBookingInquiry(inquiry: InsertBookingInquiry): Promise<BookingInquiry>;
  getBookingInquiries(): Promise<BookingInquiry[]>;
  getBookingInquiryById(id: string): Promise<BookingInquiry | null>;
  updateBookingInquiryStatus(id: string, status: string): Promise<BookingInquiry | null>;
  
  // Users (for future use)
  createUser(user: InsertUser): Promise<User>;
  getUserByEmail(email: string): Promise<User | null>;
}

// In-memory storage implementation
class MemStorage implements IStorage {
  private bookingInquiries: BookingInquiry[] = [];
  private users: User[] = [];

  async createBookingInquiry(inquiry: InsertBookingInquiry): Promise<BookingInquiry> {
    const newInquiry: BookingInquiry = {
      id: crypto.randomUUID(),
      ...inquiry,
      status: "pending",
      createdAt: new Date(),
      updatedAt: new Date(),
    };
    
    this.bookingInquiries.push(newInquiry);
    return newInquiry;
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
    const inquiry = this.bookingInquiries.find(inquiry => inquiry.id === id);
    if (inquiry) {
      inquiry.status = status;
      inquiry.updatedAt = new Date();
      return inquiry;
    }
    return null;
  }

  async createUser(user: InsertUser): Promise<User> {
    const newUser: User = {
      id: crypto.randomUUID(),
      ...user,
      isAdmin: false,
      createdAt: new Date(),
      updatedAt: new Date(),
    };
    
    this.users.push(newUser);
    return newUser;
  }

  async getUserByEmail(email: string): Promise<User | null> {
    return this.users.find(user => user.email === email) || null;
  }
}

// Export storage instance
export const storage = new MemStorage();