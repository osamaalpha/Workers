export function normalizeWords(text: string): string[] {
  return text
    .toLowerCase()
    .replace(/[^a-z\s]+/g, ' ')
    .split(/\s+/)
    .filter(Boolean);
}

export function countWords(chunk: string[], target: Set<string>) {
  const counts: Record<string, number> = {};
  for (const w of target) counts[w] = 0;
  for (const w of chunk) if (target.has(w)) counts[w] += 1;
  return counts;
}
