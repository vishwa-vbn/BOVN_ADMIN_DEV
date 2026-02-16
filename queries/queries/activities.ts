import { useQuery } from '@tanstack/react-query';

const fetchActivities = async (partnerId: string) => {
  const res = await fetch(`/api/partners/${partnerId}/activities`, { credentials: 'include' });
  if (!res.ok) throw new Error('Failed to fetch activities');
  return res.json();
};

export const useActivitiesQuery = (partnerId: string) => useQuery({
  queryKey: ['activities', partnerId],
  queryFn: () => fetchActivities(partnerId),
});