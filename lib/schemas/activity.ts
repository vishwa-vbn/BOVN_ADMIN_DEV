import * as z from 'zod';

export const activitySchema = z.object({
  title: z.string().min(1, 'Title is required'),
  description: z.string().optional(),
  activeTime: z.string().optional(),
  notes: z.string().optional(),
  imageUrl: z.string().optional(),
  imageId: z.string().optional(),
  status: z.enum(['ACTIVE', 'INACTIVE','PENDING','SUSPENDED']).default('PENDING'),
  category: z.string().optional(),
  duration: z.string().optional(),
  price: z.number().nonnegative().optional(),
});

export type ActivityInput = z.infer<typeof activitySchema>;