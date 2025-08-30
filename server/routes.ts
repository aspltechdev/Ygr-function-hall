import type { Express } from "express";
import { createServer, type Server } from "http";

export async function registerRoutes(app: Express): Promise<Server> {
  // Static website - no API routes needed
  // All functionality is now handled client-side with direct contact methods
  
  const httpServer = createServer(app);
  return httpServer;
}