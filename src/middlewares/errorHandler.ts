import { Request, Response, NextFunction } from 'express';

/**
 * Global error handler middleware for Express
 */
// eslint-disable-next-line @typescript-eslint/no-unused-vars
export const errorHandler = (err: Error, req: Request, res: Response, next: NextFunction) => {
  console.error(`[Error]: ${err.message}`);
  res.status(500).json({
    status: 'error',
    message: 'An unexpected error occurred on the server.',
  });
};

