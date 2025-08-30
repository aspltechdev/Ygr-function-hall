import { QueryClient } from "@tanstack/react-query";

export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 1000 * 60 * 5, // 5 minutes
      retry: 1,
    },
  },
});

// Static version - no server API needed
export const bookingApi = {
  create: async (data: any) => {
    // Static version - just return success message
    console.log('Booking inquiry submitted (static mode):', data);
    return { 
      success: true, 
      message: 'Thank you for your inquiry! We will contact you soon.',
      data: { id: 'static-' + Date.now(), ...data }
    };
  },
  
  getAll: async () => {
    // Static version - return empty array
    return { success: true, data: [] };
  },
  
  getById: async (id: string) => {
    // Static version - return null
    return { success: false, data: null };
  },
  
  updateStatus: async (id: string, status: string) => {
    // Static version - return success
    return { success: true, message: 'Status updated' };
  },
};