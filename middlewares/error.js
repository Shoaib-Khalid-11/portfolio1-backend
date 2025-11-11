// class ErrorHandler extends Error {
//   constructor(message, statusCode) {
//     super(message);
//     this.statusCode = statusCode;
//     Error.captureStackTrace(this, this.constructor);
//   }
// }
// export const errorMiddleware = (err, req, res, next) => {
//   err.message = err.message || "Internal Server Error";
//   err.statusCode = err.statusCode || 500;
//   if (err.code === 11000) {
//     const message = `Duplicate ${Object.keys(err.keyValue)} Entered`;
//     err = new ErrorHandler(message, 400);
//   }
//   if (err.name === "JsonWebTokenError") {
//     const message = `Json Web Token Is Invalid. Try Again!`;
//     err = new ErrorHandler(message, 400);
//   }
//   if (err.name === "TokenExpiredError") {
//     const message = `Json Web Token Is Expired. Try To Login!`;
//     err = new ErrorHandler(message, 400);
//   }
//   if (err.name === "CastError") {
//     const message = `Invalid ${err.path}`;
//     err = new ErrorHandler(message, 400);
//   }
//   const errorMessage = err.errors
//     ? Object.values(err.errors)
//         .map((error) => error.message)
//         .join(" ")
//     : err.message;

//   return res.status(err.statusCode).json({
//     success: false,
//     message: errorMessage,
//   });
// };
// export default ErrorHandler;
class ErrorHandler extends Error {
  constructor(message, statusCode) {
    super(message);
    this.statusCode = statusCode;
    this.status = statusCode >= 400 && statusCode < 500 ? "fail" : "error";
    this.isOperational = true;

    Error.captureStackTrace(this, this.constructor);
  }
}

export const errorMiddleware = (err, req, res, next) => {
  let error = { ...err };
  error.message = err.message;

  // Set default values
  error.statusCode = error.statusCode || 500;
  error.status = error.status || "error";

  // Handle specific error types
  handleSpecificErrors(error, err);

  // Send error response
  // sendErrorResponse(error, req, res);
};

const handleSpecificErrors = (error, originalErr) => {
  // Mongoose duplicate key
  if (originalErr.code === 11000) {
    const field = Object.keys(originalErr.keyValue)[0];
    error = new ErrorHandler(
      `Duplicate value for ${field}. Please use another value.`,
      400
    );
  }

  // JWT errors
  if (originalErr.name === "JsonWebTokenError") {
    error = new ErrorHandler("Invalid token. Please login again.", 401);
  }

  if (originalErr.name === "TokenExpiredError") {
    error = new ErrorHandler(
      "Your token has expired. Please login again.",
      401
    );
  }

  // Mongoose errors
  if (originalErr.name === "CastError") {
    error = new ErrorHandler(
      `Invalid ${originalErr.path}: ${originalErr.value}`,
      400
    );
  }

  if (originalErr.name === "ValidationError") {
    const errors = Object.values(originalErr.errors).map((el) => el.message);
    const message = `Invalid input data: ${errors.join(". ")}`;
    error = new ErrorHandler(message, 400);
  }
};

const sendErrorResponse = (err, req, res) => {
  // Development mode - send detailed error
  if (process.env.NODE_ENV === "development") {
    res.status(err.statusCode).json({
      success: false,
      error: err,
      message: err.message,
      stack: err.stack,
    });
  } else {
    // Production mode - send limited error information
    if (err.isOperational) {
      res.status(err.statusCode).json({
        success: false,
        message: err.message,
      });
    } else {
      // Programming or unknown errors
      console.error("ERROR 💥", err);
      res.status(500).json({
        success: false,
        message: "Something went wrong!",
      });
    }
  }
};

export default ErrorHandler;
