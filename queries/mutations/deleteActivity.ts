import { useMutation, useQueryClient } from '@tanstack/react-query';
import { toast } from 'sonner';

const deleteActivity = async (partnerId: string, id: string) => {
  const res = await fetch(`/api/partners/${partnerId}/activities/${id}`, {
    method: 'DELETE',
    credentials: 'include',
  });
  if (!res.ok) throw new Error('Failed to delete activity');
};

export const useDeleteActivityMutation = (partnerId: string, id: string) => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: () => deleteActivity(partnerId, id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['activities', partnerId] });
      toast.success('Activity deleted successfully');
    },
    onError: (err) => toast.error(err.message),
  });
};