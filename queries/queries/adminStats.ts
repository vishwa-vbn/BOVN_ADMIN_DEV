// queries/queries/adminStats.ts
export const getAdminStats = () => ({
  queryKey: ['adminStats'],
  queryFn: async () => {
    // Mock or fetch real stats
    return { totalPartners: 10 }; // Replace with real API if needed
  },
});