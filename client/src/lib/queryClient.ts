import { QueryClient } from "@tanstack/react-query";

export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 1000 * 60 * 5, // 5 minutes
      retry: 1,
    },
  },
});

// Note: This is now a frontend-only application
// For booking inquiries, users are directed to WhatsApp and direct phone contact
// No backend API calls are needed