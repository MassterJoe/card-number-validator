export type ValidationResponse =
  | {
    status: 'success';
    data: {
      cardNumber: string;
      isValid: boolean;
    };
  }
  | {
    status: 'error';
    message: string;
  };