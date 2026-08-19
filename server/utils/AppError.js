// A thrown error that carries its own HTTP status code. The centralized
// error handler in server.js reads `err.statusCode` (defaulting to 500)
// so every error response ends up in the same { success:false, message }
// shape, whether it was thrown here or was an unexpected exception.
class AppError extends Error {
  constructor(message, statusCode = 500) {
    super(message);
    this.statusCode = statusCode;
  }
}

export default AppError;
