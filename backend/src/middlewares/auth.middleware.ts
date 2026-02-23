import { Request, Response, NextFunction } from 'express';
import { verifyToken } from '../services/auth.service';
import { HttpError } from '../errors/http-error';

export interface AuthRequest extends Request {
  admin?: {
    id: string;
    email: string;
    username: string;
    role: 'admin';
  };
}

export function requireAuth(req: AuthRequest, res: Response, next: NextFunction): void {
  try {
    const token = req.cookies?.adminToken;

    if (!token) {
      throw new HttpError(401, 'Authentication required. Please provide a valid token.');
    }

    const decoded = verifyToken(token);
    
    req.admin = {
      id: decoded.id,
      email: decoded.email,
      username: decoded.username,
      role: decoded.role,
    };

    next();
  } catch (error) {
    if (error instanceof Error && error.message === 'Invalid token') {
      next(new HttpError(401, 'Invalid token'));
    } else if (error instanceof Error && error.message === 'Token expired') {
      next(new HttpError(401, 'Token expired'));
    } else {
      next(error);
    }
  }
}
