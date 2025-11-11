import jwt from "jsonwebtoken";
import { catchAsyncErrors } from "./catchASyncErrors.js";
import { User } from "../models/userSchema.js";
import ErrorHandler from "./error.js";

export const isAuthenticated = catchAsyncErrors(async (req, res, next) => {
  let token;
  // console.log(req.headers);
  if (
    req.headers.authorization &&
    req.headers.authorization.startsWith("Bearer")
  ) {
    try {
      token = req.headers.authorization.split(" ")[1];
      const decoded = jwt.verify(token, process.env.JWT_SECRET_KEY);
      req.user = await User.findById(decoded.id).select("-password");
      next();
    } catch (error) {
      return next(new ErrorHandler(error.message, 401));
    }
  } else {
    return next(new ErrorHandler("No token provided", 401));
  }
  // next();
});

export const admin = (req, res, next) => {
  if (req.user && req.user.role === "admin") {
    next();
  } else {
    return next(new ErrorHandler("Not authorized as admin", 403));
  }
};
// export { isAuthenticated, admin };
