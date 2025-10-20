export type ErrorCode = 
  | 'VALIDATION_ERROR'
  | 'AUTHENTICATION_ERROR'
  | 'AUTHORIZATION_ERROR'
  | 'PAYMENT_ERROR'
  | 'NETWORK_ERROR'
  | 'DATABASE_ERROR'
  | 'BUSINESS_ERROR';

export type ErrorDetails = Record<string, unknown>;

export interface AppErrorOptions {
  code: ErrorCode;
  message: string;
  details?: ErrorDetails;
  statusCode?: number;
}

export class AppError extends Error {
  readonly code: ErrorCode;
  readonly details?: ErrorDetails;
  readonly statusCode: number;

  constructor(options: AppErrorOptions) {
    super(options.message);
    this.name = 'AppError';
    this.code = options.code;
    this.details = options.details;
    this.statusCode = options.statusCode || 400;
  }
}

export class ValidationError extends AppError {
  constructor(message: string, details?: ErrorDetails) {
    super({
      code: 'VALIDATION_ERROR',
      message,
      details,
      statusCode: 400
    });
  }
}

export class PaymentError extends AppError {
  constructor(message: string, details?: ErrorDetails) {
    super({
      code: 'PAYMENT_ERROR',
      message,
      details,
      statusCode: 400
    });
  }
}