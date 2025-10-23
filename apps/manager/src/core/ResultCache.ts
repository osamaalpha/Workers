// Lightweight TTL caches for: (1) per-word counts, (2) whole-set counts.
// TODO: create permanent cache
type Counts = Record<string, number>;
type Entry<T> = { value: T; expiresAt: number };

const TTL = Number(process.env.RESULT_CACHE_TTL_MS ?? 60 * 60 * 1000);
const MAX_WORDS = Number(process.env.RESULT_CACHE_MAX_WORDS ?? 5000);
const MAX_SETS = Number(process.env.RESULT_CACHE_MAX_SETS ?? 1000);

const wordMap = new Map<string, Entry<number>>();
const setMap = new Map<string, Entry<Counts>>();

function now() {
  return Date.now();
}
function evictIfNeeded(map: Map<any, any>, max: number) {
  if (map.size <= max) return;

  const toDelete = map.size - max;
  let i = 0;
  for (const k of map.keys()) {
    map.delete(k);
    if (++i >= toDelete) break;
  }
}
function fresh<T>(e?: Entry<T>) {
  return e && e.expiresAt > now();
}

function setKey(words: string[]) {
  return words.join('|');
}

export const resultCache = {
  getWord(word: string): number | undefined {
    const e = wordMap.get(word);
    if (fresh(e)) return e!.value;
    if (e) wordMap.delete(word);
    return undefined;
  },
  setWord(word: string, count: number) {
    wordMap.set(word, { value: count, expiresAt: now() + TTL });
    evictIfNeeded(wordMap, MAX_WORDS);
  },

  getSet(words: string[]): Counts | undefined {
    const e = setMap.get(setKey(words));
    if (fresh(e)) return e?.value;
    if (e) setMap.delete(setKey(words));
    return undefined;
  },
  setSet(words: string[], counts: Counts) {
    setMap.set(setKey(words), { value: counts, expiresAt: now() + TTL });
    evictIfNeeded(setMap, MAX_SETS);
  },

  splitKnown(words: string[]) {
    const known: Counts = {};
    const unknown: string[] = [];
    for (const w of words) {
      const v = this.getWord(w);
      if (typeof v === 'number') known[w] = v;
      else unknown.push(w);
    }
    return { known, unknown };
  },

  merge(a: Counts, b: Counts) {
    const out: Counts = { ...a };
    for (const [k, v] of Object.entries(b)) out[k] = (out[k] ?? 0) + v;
    return out;
  },
};
