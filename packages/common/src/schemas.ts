import { z } from 'zod';

export const CreateJobSchema = z.object({
  words: z.array(z.string().min(1)).min(1).max(50),
});
export type CreateJobInput = z.infer<typeof CreateJobSchema>;
