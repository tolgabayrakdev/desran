export class ApiError extends Error {
  constructor(statusCode, message, options) {
    super(message, options);
    this.name = 'ApiError';
    this.statusCode = statusCode;
  }
}
