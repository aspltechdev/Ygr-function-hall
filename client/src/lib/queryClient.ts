import { QueryClient } from "@tanstack/react-query";

export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 1000 * 60 * 5, // 5 minutes
      retry: 1,
    },
  },
});

// API helper function for making requests
async function apiRequest(url: string, options: RequestInit = {}) {
  const response = await fetch(url, {
    headers: {
      'Content-Type': 'application/json',
      ...options.headers,
    },
    ...options,
  });
  
  if (!response.ok) {
    const errorData = await response.json().catch(() => ({ error: 'Request failed' }));
    throw new Error(errorData.error || `HTTP ${response.status}`);
  }
  
  return response.json();
}

// Booking API with real server endpoints
export const bookingApi = {
  create: async (data: any) => {
    return apiRequest('/api/booking-inquiries', {
      method: 'POST',
      body: JSON.stringify(data),
    });
  },
  
  getAll: async () => {
    return apiRequest('/api/booking-inquiries');
  },
  
  getById: async (id: string) => {
    return apiRequest(`/api/booking-inquiries/${id}`);
  },
  
  updateStatus: async (id: string, status: string) => {
    return apiRequest(`/api/booking-inquiries/${id}/status`, {
      method: 'PATCH',
      body: JSON.stringify({ status }),
    });
  },
};