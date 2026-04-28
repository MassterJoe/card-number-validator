import { Request, Response, NextFunction } from 'express';
import { CardValidatorService } from '../services/CardValidatorService';
import { ValidationResponse } from '../types';

export class CardValidatorController {
  private validatorService: CardValidatorService;

  constructor() {
    this.validatorService = new CardValidatorService();
  }

  /**
   * @openapi
   * /api/card/validate:
   *   post:
   *     summary: Validate a credit card number
   *     description: Uses the Luhn Algorithm to check if a card number is valid.
   *     tags: [Validation]
   *     requestBody:
   *       required: true
   *       content:
   *         application/json:
   *           schema:
   *             type: object
   *             required:
   *               - cardNumber
   *             properties:
   *               cardNumber:
   *                 type: string
   *                 example: "79927398713"
   *                 description: The credit card number to validate (spaces and dashes are allowed).
   *     responses:
   *       200:
   *         description: Validation check completed
   *         content:
   *           application/json:
   *             schema:
   *               type: object
   *               properties:
   *                 status:
   *                   type: string
   *                   example: "success"
   *                 data:
   *                   type: object
   *                   properties:
   *                     cardNumber:
   *                       type: string
   *                       example: "79927398713"
   *                     isValid:
   *                       type: boolean
   *                       example: true
   *       400:
   *         description: Invalid input
   *       500:
   *         description: Internal server error
   */
  public validate = (

    req: Request,
    res: Response<ValidationResponse>,
    next: NextFunction
  ): void => {
    try {
      const { cardNumber } = req.body as { cardNumber: string };

      if (typeof cardNumber !== 'string' || cardNumber.trim() === '') {
        res.status(400).json({
          status: 'error',
          message: 'Card number is required and must be a non-empty string',
        });
        return;
      }

      const { sanitizedNumber, isValid } = this.validatorService.validateCardNumber(cardNumber);

      res.status(200).json({
        status: 'success',
        data: {
          cardNumber: sanitizedNumber,
          isValid,
        },
      });
    } catch (error) {
      next(error);
    }
  };
}