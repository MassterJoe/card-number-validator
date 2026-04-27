import { CardValidatorService } from '../../services/CardValidatorService';

describe('CardValidatorService', () => {
  let service: CardValidatorService;

  beforeEach(() => {
    service = new CardValidatorService();
  });

  it('should return true for a valid card number (Luhn Algorithm)', () => {
    // Valid sample test card number
    expect(service.validateCardNumber('79927398713').isValid).toBe(true);
    // Another valid number
    expect(service.validateCardNumber('49927398716').isValid).toBe(true);
  });

  it('should return false for an invalid card number', () => {
    expect(service.validateCardNumber('79927398714').isValid).toBe(false);
  });

  it('should return true for valid numbers with spaces or dashes', () => {
    expect(service.validateCardNumber('7992-7398-713').isValid).toBe(true);
    expect(service.validateCardNumber('4992 7398 716').isValid).toBe(true);
  });

  it('should return false for empty string', () => {
    expect(service.validateCardNumber('').isValid).toBe(false);
  });

  it('should return false for string containing non-numeric characters', () => {
    expect(service.validateCardNumber('4992739871A').isValid).toBe(false);
  });
});
