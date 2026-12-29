import type { Request, Response, NextFunction } from 'express';
import type { DecodedIdToken } from 'firebase-admin/auth';
import { adminAuth } from '../lib/firebase-admin.ts';
import { getOrCreateUser } from '../db/queries.ts';
import type { UserProfile } from '../types.ts';

export interface AuthRequest extends Request {
  firebaseUser?: DecodedIdToken;
  dbUser?: UserProfile;
}

const DEFAULT_ADMIN_EMAIL = 'durojayeganiu24@gmail.com';

export function isConfiguredAdminEmail(email: string, emailVerified?: boolean): boolean {
  if (!emailVerified) return false;
  const configured = (process.env['ADMIN_EMAIL'] || DEFAULT_ADMIN_EMAIL).trim().toLowerCase();
  if (!configured) return false;
  return email.trim().toLowerCase() === configured;
}

export const requireAuth = async (
  req: AuthRequest,
  res: Response,
  next: NextFunction,
): Promise<void> => {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    res.status(401).json({ error: 'Unauthorized: Missing authentication token.' });
    return;
  }

  const token = authHeader.slice('Bearer '.length).trim();
  if (!token) {
    res.status(401).json({ error: 'Unauthorized: Empty authentication token.' });
    return;
  }

  let decoded: DecodedIdToken;
  try {
    decoded = await adminAuth.verifyIdToken(token);
  } catch (error) {
    console.error('Error verifying Firebase ID token:', error);
    res.status(401).json({ error: 'Unauthorized: Invalid or expired session.' });
    return;
  }

  try {
    const email = (decoded.email ?? '').trim().toLowerCase();
    const name = typeof decoded.name === 'string' ? decoded.name.trim() : '';
    const shouldBeAdmin = isConfiguredAdminEmail(email, decoded.email_verified);
    const dbUser = await getOrCreateUser(decoded.uid, email, name, shouldBeAdmin);
    req.firebaseUser = decoded;
    req.dbUser = dbUser;
    next();
  } catch (error) {
    console.error('Failed to synchronize user account:', error);
    res.status(500).json({ error: 'Unable to load your account right now. Please try again.' });
  }
};

export const requireActivated = (
  req: AuthRequest,
  res: Response,
  next: NextFunction,
): void => {
  if (!req.dbUser) {
    res.status(401).json({ error: 'Unauthorized: Sign in required.' });
    return;
  }
  if (!req.dbUser.isActivated && req.dbUser.role !== 'admin') {
    res.status(403).json({ error: 'Activation required. Enter a valid WhatsApp activation code to unlock this app.' });
    return;
  }
  next();
};

export const requireAdmin = (
  req: AuthRequest,
  res: Response,
  next: NextFunction,
): void => {
  if (!req.dbUser) {
    res.status(401).json({ error: 'Unauthorized: Sign in required.' });
    return;
  }
  if (req.dbUser.role !== 'admin') {
    res.status(403).json({ error: 'Forbidden: Administrator access required.' });
    return;
  }
  next();
};
