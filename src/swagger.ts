import swaggerJsdoc from 'swagger-jsdoc';

const options: swaggerJsdoc.Options = {
  definition: {
    openapi: '3.0.0',
    info: {
      title: 'Card Number Validator API',
      version: '1.0.0',
      description: 'A simple API to validate credit card numbers using the Luhn Algorithm',
      contact: {
        name: 'Salawu Olanrewaju Joseph',
      },
    },
    servers: [
      {
        url: 'http://localhost:3000',
        description: 'Development server',
      },
      {
        url: 'https://card-number-validator.onrender.com',
        description: 'Production server',
      },
    ],
  },
  apis: ['./src/controllers/*.ts', './src/routes/*.ts'], // Path to the API docs
};

export const specs = swaggerJsdoc(options);
