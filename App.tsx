import React from 'react';
import { QueryClient, QueryClientProvider } from 'react-query';
import { RootNavigator } from './src/navigation/RootNavigator';

// Create a client for React Query
const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      retry: 2,
      cacheTime: 1000 * 60 * 5, // 5 minutes
    },
    mutations: {
      retry: 1,
    },
  },
});

/**
 * Main App Component
 * Sets up React Query provider and Navigation
 */
export default function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <RootNavigator />
    </QueryClientProvider>
  );
}
