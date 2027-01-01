export class ApiError extends Error {
  /** options.code: istemcinin mesaj metnine bakmadan ayırt edebileceği sabit kod. */
  constructor(statusCode, message, { code, ...options } = {}) {
    super(message, options);
    this.name = 'ApiError';
    this.statusCode = statusCode;
    this.code = code;
  }
}
