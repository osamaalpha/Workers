import { normalizeWords } from '@drac/common';

export function chunkWords(text: string, chunkSize: number) {
  const words = normalizeWords(text);
  const chunks: string[][] = [];
  for (let i = 0; i < words.length; i += chunkSize) {
    chunks.push(words.slice(i, i + chunkSize));
  }
  return chunks;
}
