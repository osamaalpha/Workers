import crypto from 'crypto';
export const createHashKey = (words) => crypto.createHash('sha1').update(words.join('|')).digest('hex');
//# sourceMappingURL=hashing.js.map