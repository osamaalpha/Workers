import type { ErrorRequestHandler } from 'express';
import { logger } from '../core/Logger';

export const errorMiddleware: ErrorRequestHandler = (err, _req, res, _next) => {
  logger.error({ err }, 'Unhandled error');
  res.status(400).json({ error: err?.message ?? 'Unknown error' });
};
