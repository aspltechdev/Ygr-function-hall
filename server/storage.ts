// Static website - no storage functionality needed
// This file can be removed as the website no longer requires backend data storage

export interface IStorage {
  // No storage methods needed for static site
}

export class MemStorage implements IStorage {
  // No storage implementation needed for static site
}

export const storage = new MemStorage();