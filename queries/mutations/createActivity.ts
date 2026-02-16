import { useMutation, useQueryClient } from '@tanstack/react-query';
import { ActivityInput } from '@/lib/schemas/activity';
import { toast } from 'sonner';

const createActivity = async (partnerId: string, data: ActivityInput) => {
  const res = await fetch(`/api/partners/${partnerId}/activities`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
    credentials: 'include',
  });
  if (!res.ok) throw new Error('Failed to create activity');
  return res.json();
};

export const useCreateActivityMutation = (partnerId: string) => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (data: ActivityInput) => createActivity(partnerId, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['activities', partnerId] });
      toast.success('Activity created successfully');
    },
    onError: (err) => toast.error(err.message),
  });
};