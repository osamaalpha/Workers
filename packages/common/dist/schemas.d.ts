import { z } from 'zod';
export declare const CreateJobSchema: z.ZodObject<{
    words: z.ZodArray<z.ZodString, "many">;
}, "strip", z.ZodTypeAny, {
    words: string[];
}, {
    words: string[];
}>;
export type CreateJobInput = z.infer<typeof CreateJobSchema>;
//# sourceMappingURL=schemas.d.ts.map