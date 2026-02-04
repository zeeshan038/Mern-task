import { verifyAccessToken } from "../utils/methods.js";
import User from "../models/user.js";

/**
 * Middleware to protect routes - Verify Access Token
 */
export const protect = async (req, res, next) => {
    let token;

    // Check if token exists in Authorization header
    if (req.headers.authorization && req.headers.authorization.startsWith("Bearer")) {
        try {
            // Get token from header
            token = req.headers.authorization.split(" ")[1];

            // Verify token
            const decoded = verifyAccessToken(token);

            // Get user from token (exclude password)
            req.user = await User.findById(decoded.id).select("-password -refreshToken");

            if (!req.user) {
                return res.status(401).json({
                    status: false,
                    msg: "User not found"
                });
            }

            next();
        } catch (error) {
            console.error("Auth Middleware Error:", error.message);

            if (error.name === "TokenExpiredError") {
                return res.status(401).json({
                    status: false,
                    msg: "Access token expired",
                    code: "TOKEN_EXPIRED"
                });
            }

            return res.status(401).json({
                status: false,
                msg: "Not authorized, invalid token"
            });
        }
    } else {
        return res.status(401).json({
            status: false,
            msg: "Not authorized, no token provided"
        });
    }
};
