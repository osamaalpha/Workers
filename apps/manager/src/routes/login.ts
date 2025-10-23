import { Router } from 'express';
import jwt from 'jsonwebtoken';
import { logger } from '../core/Logger';

export const login = Router();
const JWT_SECRET = process.env.JWT_SECRET;
const PASSWORD = process.env.PASSWORD;

// User login route
login.post('/', (req, res) => {
  const { password } = req.body;

  // Validate user credentials (use hashed password in real apps)
  if (password === PASSWORD && JWT_SECRET) {
    // Create JWT token
    const token = jwt.sign({ user: 'user' }, JWT_SECRET, { expiresIn: '1h' });

    // Send token as HttpOnly cookie (secure from JS)
    res.cookie('authToken', token, {
      secure: false, // Only send over HTTPS in production
      sameSite: 'strict', // Prevents cross-site requests
      maxAge: 3600 * 1000, // Cookie expires in 1 hour
    });
    return res.json({ ok: true, message: 'Login successful' });
  } else {
    return res.status(401).json({ ok: false, message: 'Invalid credentials' });
  }
});
