import { Request, Response, NextFunction } from 'express';
import { CardValidatorService } from '../services/CardValidatorService';
import { ValidationResponse } from '../types';

export class CardValidatorController {
  private validatorService: CardValidatorService;

  constructor() {
    this.validatorService = new CardValidatorService();
  }

  /**
   * Handles the request to validate a card number.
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