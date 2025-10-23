export function normalizeWords(text) {
    return text
        .toLowerCase()
        .replace(/[^a-z\s]+/g, ' ')
        .split(/\s+/)
        .filter(Boolean);
}
export function countWords(chunk, target) {
    const counts = {};
    for (const w of target)
        counts[w] = 0;
    for (const w of chunk)
        if (target.has(w))
            counts[w] += 1;
    return counts;
}
//# sourceMappingURL=tokenizer.js.map