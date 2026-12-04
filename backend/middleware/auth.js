
import jwt from "jsonwebtoken";
import User from "../models/User.js";

// Check whether the request has a valid JWT token
export const protect = async (req, res, next) => {
  try {
    // Get the Authorization header
    const authHeader = req.headers.authorization;

    // Check whether the token exists
    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      return res.status(401).json({
        message: "Not authorized, token missing",
      });
    }

    // Extract the token from "Bearer token"
    const token = authHeader.split(" ")[1];

    // Verify the token using our secret key
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    // Find the user associated with this token
    const user = await User.findById(decoded.userId);

    if (!user) {
      return res.status(401).json({
        message: "Not authorized, user not found",
      });
    }

    // Make the logged-in user available to the next function
    req.user = user;
      console.log("Authenticated user:", req.user.email);

    // Continue to the requested route
    next();
  } catch (error) {
    return res.status(401).json({
      message: "Not authorized, invalid or expired token",
    });
  }
};
