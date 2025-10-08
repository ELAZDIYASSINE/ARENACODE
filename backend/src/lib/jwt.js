import jwt from 'jsonwebtoken';

const JWT_SECRET = process.env.JWT_SECRET || 'change_me';
const DEFAULT_EXPIRES = '7d';

export function signToken(payload, options = {}) {
  return jwt.sign(payload, JWT_SECRET, { expiresIn: DEFAULT_EXPIRES, ...options });
}

export function verifyToken(token) {
  return jwt.verify(token, JWT_SECRET);
}
