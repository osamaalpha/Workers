export function validateWords(input: string): string[] {
  return Array.from(
    new Set(
      input
        .split(',')
        .map((w) => w.trim().toLowerCase())
        .filter(Boolean),
    ),
  ).sort();
}
