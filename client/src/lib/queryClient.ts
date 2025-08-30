import { QueryClient } from "@tanstack/react-query";

// Simple query client for static site (no API calls)
export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      refetchInterval: false,
      refetchOnWindowFocus: false,
      staleTime: Infinity,
      retry: false,
      enabled: false, // Disable all queries since this is a static site
    },
    mutations: {
      retry: false,
    },
  },
});
