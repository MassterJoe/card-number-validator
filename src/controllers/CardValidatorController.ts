import { Request, Response } from 'express';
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
    req: Request<{}, {}, { cardNumber: string }>,
    res: Response<ValidationResponse>
  ): void => {
    const { cardNumber } = req.body;

    if (typeof cardNumber !== 'string' || cardNumber.trim() === '') {
      res.status(400).json({
        status: 'error',
        message: 'Card number is required and must be a non-empty string',
      });
      return;
    }

    try {
      const { sanitizedNumber, isValid } = this.validatorService.validateCardNumber(cardNumber);

      res.status(200).json({
        status: 'success',
        data: {
          cardNumber: sanitizedNumber,
          isValid,
        },
      });
    } catch (error) {
      res.status(500).json({
        status: 'error',
        message: 'Internal server error during validation',
      });
    }
  };
}