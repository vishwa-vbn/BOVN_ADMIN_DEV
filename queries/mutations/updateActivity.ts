import { useMutation, useQueryClient } from '@tanstack/react-query';
import { ActivityInput } from '@/lib/schemas/activity';
import { toast } from 'sonner';

const updateActivity = async (partnerId: string, activityId: string, data: Partial<ActivityInput>) => {

  console.log("partner id",partnerId,"activity id",activityId)
  if (!activityId?.trim()) {
    throw new Error('Cannot update: activity ID is missing');
  }

  const res = await fetch(`/api/partners/${partnerId}/activities/${activityId}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
    credentials: 'include',
  });

  if (!res.ok) {
    const errData = await res.json().catch(() => ({}));
    throw new Error(errData.error || 'Failed to update activity');
  }

  return res.json();
};

export const useUpdateActivityMutation = (partnerId: string, activityId?: string) => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: Partial<ActivityInput>) => {
      if (!activityId) {
        return Promise.reject(new Error('Activity ID is required for update'));
      }
      return updateActivity(partnerId, activityId, data);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['activities', partnerId] });
      toast.success('Activity updated successfully');
    },
    onError: (err: any) => {
      toast.error(err.message || 'Failed to update activity');
    },
  });
};