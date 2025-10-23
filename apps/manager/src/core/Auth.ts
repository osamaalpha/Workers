import type { RequestHandler } from 'express';
import jwt from 'jsonwebtoken';

const JWT_SECRET = process.env.JWT_SECRET;

export const userAuth: RequestHandler = (req: any, res, next) => {
  const token = req.cookies.authToken;

  if (!token) {
    return res.status(403).json({ message: 'Access denied' });
  }

  jwt.verify(token, JWT_SECRET as string, (err: any, user: any) => {
    if (err) {
      return res.status(403).json({ message: 'Invalid token' });
    }
    req.user = user;
    next();
  });
};

export const workerAuth: RequestHandler = (req, res, next) => {
  const hdr = req.headers.authorization ?? '';
  const token = hdr.startsWith('Bearer ') ? hdr.slice(7) : null;
  if (token && token === process.env.WORKER_TOKEN) return next();
  res.status(401).json({ error: 'Worker unauthorized' });
};
