import { isLuhnValid } from '../utils/luhnValidator';



export class CardValidatorService {

  public validateCardNumber(cardNumber: string): {
    sanitizedNumber: string;
    isValid: boolean;
  } {
    const sanitizedNumber = cardNumber.replace(/[\s-]/g, '');

    if (!sanitizedNumber || !/^\d+$/.test(sanitizedNumber)) {
      return {
        sanitizedNumber,
        isValid: false,
      };
    }

    const isValid = isLuhnValid(sanitizedNumber);

    return {
      sanitizedNumber,
      isValid,
    };
  }
}