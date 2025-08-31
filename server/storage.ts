import { BookingInquiry, InsertBookingInquiry, User, InsertUser } from "../shared/schema.js";

// Storage interface for all CRUD operations
export interface IStorage {
  // Booking inquiry operations
  createBookingInquiry(inquiry: InsertBookingInquiry): Promise<BookingInquiry>;
  getBookingInquiry(id: number): Promise<BookingInquiry | null>;
  getAllBookingInquiries(): Promise<BookingInquiry[]>;
  updateBookingInquiry(id: number, updates: Partial<InsertBookingInquiry>): Promise<BookingInquiry | null>;
  deleteBookingInquiry(id: number): Promise<boolean>;

  // User operations (for future use)
  createUser(user: InsertUser): Promise<User>;
  getUser(id: number): Promise<User | null>;
  getUserByEmail(email: string): Promise<User | null>;
  getAllUsers(): Promise<User[]>;
}

// In-memory storage implementation
export class MemStorage implements IStorage {
  private bookingInquiries: BookingInquiry[] = [];
  private users: User[] = [];
  private nextBookingId = 1;
  private nextUserId = 1;

  // Booking inquiry operations
  async createBookingInquiry(inquiry: InsertBookingInquiry): Promise<BookingInquiry> {
    const newInquiry: BookingInquiry = {
      id: this.nextBookingId++,
      ...inquiry,
      budget: inquiry.budget || null,
      specialRequests: inquiry.specialRequests || null,
      cateringRequired: inquiry.cateringRequired || false,
      decorationRequired: inquiry.decorationRequired || false,
      photographyRequired: inquiry.photographyRequired || false,
      status: inquiry.status || "pending",
      createdAt: new Date()
    };

    this.bookingInquiries.push(newInquiry);
    return newInquiry;
  }

  async getBookingInquiry(id: number): Promise<BookingInquiry | null> {
    const inquiry = this.bookingInquiries.find(b => b.id === id);
    return inquiry || null;
  }

  async getAllBookingInquiries(): Promise<BookingInquiry[]> {
    return [...this.bookingInquiries].sort((a, b) => 
      new Date(b.createdAt!).getTime() - new Date(a.createdAt!).getTime()
    );
  }

  async updateBookingInquiry(id: number, updates: Partial<InsertBookingInquiry>): Promise<BookingInquiry | null> {
    const index = this.bookingInquiries.findIndex(b => b.id === id);
    if (index === -1) return null;

    const updated = { ...this.bookingInquiries[index], ...updates };
    this.bookingInquiries[index] = updated;
    return updated;
  }

  async deleteBookingInquiry(id: number): Promise<boolean> {
    const index = this.bookingInquiries.findIndex(b => b.id === id);
    if (index === -1) return false;

    this.bookingInquiries.splice(index, 1);
    return true;
  }

  // User operations
  async createUser(user: InsertUser): Promise<User> {
    const newUser: User = {
      id: this.nextUserId++,
      ...user,
      phone: user.phone || null,
      createdAt: new Date()
    };

    this.users.push(newUser);
    return newUser;
  }

  async getUser(id: number): Promise<User | null> {
    const user = this.users.find(u => u.id === id);
    return user || null;
  }

  async getUserByEmail(email: string): Promise<User | null> {
    const user = this.users.find(u => u.email === email);
    return user || null;
  }

  async getAllUsers(): Promise<User[]> {
    return [...this.users].sort((a, b) => 
      new Date(b.createdAt!).getTime() - new Date(a.createdAt!).getTime()
    );
  }
}