"use client"
import {
  QueryClient,
  QueryClientProvider, 
} from "@tanstack/react-query";

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      // cacheTime: 10 * 60 * 1000, // 10 minutes
      staleTime: Infinity, // 5 minutes
      // refetchOnWindowFocus: false,
      // retry: 1, // Retry failed requests once
    },
  },
});

const QueryProvider = ({children}: { children: React.ReactNode }) => {
  return (
    <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>
  );
};

export default QueryProvider;
