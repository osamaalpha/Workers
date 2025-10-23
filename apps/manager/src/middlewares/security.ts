import type { Request, Response, NextFunction } from 'express';
import rateLimit from 'express-rate-limit';
import helmet from 'helmet';
import cors from 'cors';

export const security = [
  helmet(),
  cors({ origin: process.env.CORS_ORIGIN?.split(',') ?? true, credentials: true }),
];

export function requireAuthWorker(req: Request, res: Response, next: NextFunction) {
  const hdr = req.header('authorization');
  const token = hdr?.replace(/^Bearer\s+/i, '');
  if (!token || token !== process.env.WORKER_TOKEN) {
    return res.status(401).json({ error: 'unauthorized worker' });
  }
  return next();
}

const isWorker = (req: Request) =>
  req.header('authorization')?.replace(/^Bearer\s+/i, '') === process.env.WORKER_TOKEN;

export const publicLimiter = rateLimit({
  windowMs: 60_000,
  limit: 60,
  standardHeaders: true,
  legacyHeaders: false,
});

export const workerLimiter = rateLimit({
  windowMs: 1_000,
  limit: 1000,
  skip: isWorker, // <- authenticated workers are not rate-limited
  standardHeaders: true, //
  legacyHeaders: false, //
});
