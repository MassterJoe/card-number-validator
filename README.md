# Card Number Validator API

This is a Backend Intern Assessment project to validate credit card numbers. 
It exposes a single POST endpoint to check the validity of a given card number using the Luhn Algorithm.


The api is live at https://card-number-validator.onrender.com/

## API Usage
**Endpoint:** `POST /api/card/validate`

**Request Body:**
```json
{
  "cardNumber": "79927398713"
}
```

You can test with postman or any other API testing tool.

Interactive API Documentation (Swagger): [https://card-number-validator.onrender.com/api-docs](https://card-number-validator.onrender.com/api-docs)



## Technology Stack
- Node.js
- TypeScript
- Express.js
- Jest & Supertest (for testing)

## Project Structure and Decisions
- **`src/app.ts`**: The core Express application setup and entry point. Middlewares, routes, and the server listening logic are all registered here.
- **`src/controllers/CardValidatorController.ts`**: Handles HTTP requests and responses, isolating Express logic from business logic. Uses typed requests and responses.
- **`src/services/CardValidatorService.ts`**: The service layer that delegates the validation logic.
- **`src/utils/luhnValidator.ts`**: Contains the pure business logic (Luhn Algorithm) for validating the card number. Extracting this out keeps the service clean and reusable.
- **`src/types/index.ts`**: Shared TypeScript types to ensure strict typing across the request/response lifecycle.
- **`src/routes/cardValidatorRoutes.ts`**: Defines the routing for the validator endpoint.
- **`src/middlewares/errorHandler.ts`**: Global error handler for gracefully managing unexpected server errors.
- **`tests/`**: Contains `unit` and `integration` tests. Extracted out of the `src` directory to keep production code isolated.

## Edge Case and Error Handling
- Checks for missing or empty card numbers.
- Validates that the input is a string.
- Handles card numbers containing spaces or dashes.
- Verifies that the string only contains digits after sanitization.
- Graceful 400 Bad Request responses are returned for invalid inputs, while unexpected errors are caught by a global 500 error handler.

## Setup Instructions

### Prerequisites
- Node.js (v18 or higher recommended)
- npm

### Installation
1. Clone the repository
2. Install the dependencies:
   ```
   npm install
   ```

### Running the Application
To run the server in development mode (with auto-restart):
npm run dev

The server will start on `http://localhost:3000` (or the port specified in your `.env` file).

To build the project for production:

npm run build


To run the compiled production code:

npm run start


### Running Tests
To execute the test suite (Unit and Integration tests):

npm run test


