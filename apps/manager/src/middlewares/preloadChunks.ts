import { chunkWords } from '../core/Chunker.js';

// Internal: load & cache chunks on app.locals with retry
async function ensureLoaded(app: any): Promise<string[][]> {
  if (app.locals.chunks) return app.locals.chunks;
  if (!app.locals._chunksPromise) {
    app.locals._chunksPromise = (async () => {
      const url = process.env.DRACULA_URL!;
      const chunkSize = Number(process.env.CHUNK_SIZE ?? 1000);
      let attempt = 0;

      while (true) {
        try {
          const res = await fetch(url);
          if (!res.ok) throw new Error(`Fetch failed: ${res.status}`);
          const text = await res.text();
          const chunks = chunkWords(text, chunkSize);
          app.locals.chunks = chunks;
          return chunks;
        } catch (e) {
          attempt++;
          const delay = Math.min(30_000, 1000 * 2 ** attempt);
          await new Promise((r) => setTimeout(r, delay));
        }
      }
    })();
  }
  return app.locals._chunksPromise;
}

export async function getChunks(app: any) {
  return ensureLoaded(app);
}
