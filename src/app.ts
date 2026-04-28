import express, { Application, Request, Response, NextFunction } from 'express';
import cors from 'cors';
import cardValidatorRoutes from './routes/cardValidatorRoutes';
import { errorHandler } from './middlewares/errorHandler';
import dotenv from 'dotenv';
import swaggerUi from 'swagger-ui-express';
import { specs } from './swagger';

const app: Application = express();
dotenv.config();

const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

// Swagger Documentation
app.use('/api-docs', (req: Request, res: Response, next: NextFunction) => {
  // Ensure the trailing slash for Swagger UI assets
  if (req.originalUrl === '/api-docs') {
    return res.redirect(301, '/api-docs/');
  }
  next();
}, swaggerUi.serve, swaggerUi.setup(specs, { explorer: true }));




app.get('/', (req: Request, res: Response) => {
  res.status(200).json({ status: 'success', message: 'Card Number Validator API is running' });
});

app.use('/api/card', cardValidatorRoutes);

app.use((req: Request, res: Response) => {
  res.status(404).json({ status: 'error', message: 'Endpoint not found' });
});


app.use(errorHandler);



if (process.env.NODE_ENV !== 'test') {
  app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
  });
}

export default app;
