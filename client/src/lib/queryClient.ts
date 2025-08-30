import { QueryClient } from "@tanstack/react-query";

export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 1000 * 60 * 5, // 5 minutes
      retry: 1,
    },
  },
});

// API base URL
const API_BASE = process.env.NODE_ENV === 'production' 
  ? '/api' 
  : 'http://localhost:5000/api';

// Generic API request function
export async function apiRequest(endpoint: string, options: RequestInit = {}) {
  const url = `${API_BASE}${endpoint}`;
  
  const config: RequestInit = {
    headers: {
      'Content-Type': 'application/json',
      ...options.headers,
    },
    ...options,
  };

  const response = await fetch(url, config);
  
  if (!response.ok) {
    const error = await response.json().catch(() => ({
      message: `HTTP ${response.status}: ${response.statusText}`
    }));
    throw new Error(error.message || 'API request failed');
  }

  return response.json();
}

// Booking inquiry API functions
export const bookingApi = {
  create: (data: any) => 
    apiRequest('/booking-inquiries', {
      method: 'POST',
      body: JSON.stringify(data),
    }),
    
  getAll: () => 
    apiRequest('/booking-inquiries'),
    
  getById: (id: string) => 
    apiRequest(`/booking-inquiries/${id}`),
    
  updateStatus: (id: string, status: string) => 
    apiRequest(`/booking-inquiries/${id}/status`, {
      method: 'PATCH',
      body: JSON.stringify({ status }),
    }),
};