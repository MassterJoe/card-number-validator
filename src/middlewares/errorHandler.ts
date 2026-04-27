import { Request, Response } from 'express';

/**
 * Global error handler middleware for Express
 */
export const errorHandler = (err: Error, req: Request, res: Response) => {
  console.error(`[Error]: ${err.message}`);
  res.status(500).json({
    status: 'error',
    message: 'An unexpected error occurred on the server.',
  });
};
