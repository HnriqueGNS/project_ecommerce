import { NextFunction, Request, Response } from 'express';
import jwt from 'jsonwebtoken';
import AppError from '../errors/AppError';
import { UserRole } from '../enums/user-role.enum';

type TokenPayload = {
  userId: string;
  email: string;
  role: UserRole;
  iat: number;
  exp: number;
};

export type AuthenticatedRequest = Request & {
  user?: {
    userId: string;
    email: string;
    role: UserRole;
  };
};

export const authenticate = (req: AuthenticatedRequest, _res: Response, next: NextFunction) => {
  try {
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      throw new AppError('Token de autenticação não informado', 401);
    }

    const token = authHeader.split(' ')[1];
    const jwtSecret = process.env.JWT_SECRET;

    if (!jwtSecret) {
      throw new AppError('Erro de configuração em JWT_SECRET', 500);
    }

    const payload = jwt.verify(token, jwtSecret) as TokenPayload;
    req.user = {
      userId: payload.userId,
      email: payload.email,
      role: payload.role,
    };

    next();
  } catch (err: unknown) {
    if (err instanceof AppError) {
      return _res.status(err.statusCode).json({ error: err.message });
    }
    return _res.status(401).json({ error: 'Token inválido ou expirado' });
  }
};
