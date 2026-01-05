import { NotFoundError } from '@application/errors/appError';
import { Request, Response, NextFunction } from 'express';

export function notFoundHandler(_req: Request, _res: Response, next: NextFunction) {
  next(new NotFoundError('Route not found'));
}
