
import { AppError } from '@application/errors/appError';
import { NextFunction, Request, Response } from 'express';
import { STATUS_CODES } from 'http';

export function errorHandler(err: Error, _req: Request, res: Response, _next: NextFunction) {
  console.error(err);

  if (err instanceof AppError) {
    return res
      .status(err.statusCode)
      .json({ success: false, error: STATUS_CODES[err.statusCode], message: err.message });
  }

  console.log(err.message);
  return res
    .status(500)
    .json({ success: false, error: 'Internal Server Error', message: err.message });
}
