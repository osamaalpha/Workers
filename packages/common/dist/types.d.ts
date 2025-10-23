export type WordCountMap = Record<string, number>;
export interface ChunkTask {
    jobId: string;
    chunkIndex: number;
    words: string[];
    chunk: string[];
}
export interface Progress {
    processed: number;
    total: number;
    percentage?: number;
}
//# sourceMappingURL=types.d.ts.map