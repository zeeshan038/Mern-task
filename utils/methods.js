import jwt from "jsonwebtoken";


/**
 * Generate Access Token (short-lived)
 * @param {string} id - User ID
 * @returns {string} Access token
 */
export const generateAccessToken = (id) => {
    return jwt.sign({ id }, process.env.JWT_SECRET, { expiresIn: "15m" });
}

/**
 * Generate Refresh Token (long-lived)
 * @param {string} id - User ID
 * @returns {string} Refresh token
 */
export const generateRefreshToken = (id) => {
    return jwt.sign({ id }, process.env.JWT_REFRESH_SECRET, { expiresIn: "7d" });
}

/**
 * Verify Access Token
 * @param {string} token - Access token to verify
 * @returns {object} Decoded token payload
 */
export const verifyAccessToken = (token) => {
    return jwt.verify(token, process.env.JWT_SECRET);
}

/**
 * Verify Refresh Token
 * @param {string} token - Refresh token to verify
 * @returns {object} Decoded token payload
 */
export const verifyRefreshToken = (token) => {
    return jwt.verify(token, process.env.JWT_REFRESH_SECRET);
}