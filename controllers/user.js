import User from "../models/user.js";
import bcrypt from "bcryptjs";
import { generateAccessToken, generateRefreshToken, verifyRefreshToken } from "../utils/methods.js";


/**
 * @Description Register User
 * @route POST /api/user/register
 * @access Public
 */
export const registerUser = async (req, res) => {
    const { name, email, password } = req.body;

    if (!name || !email || !password) {
        return res.status(400).json({
            status: false,
            msg: "Please fill all the fields"
        });
    }

    try {
        // Check if user already exists
        const existingUser = await User.findOne({ email });
        if (existingUser) {
            return res.status(400).json({
                status: false,
                msg: "User already exists"
            });
        }

        // Hash password
        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt);

        // Create user
        const user = await User.create({
            name,
            email,
            password: hashedPassword
        });

        // Generate tokens
        const accessToken = generateAccessToken(user._id);
        const refreshToken = generateRefreshToken(user._id);

        // Save refresh token to database
        user.refreshToken = refreshToken;
        await user.save();

        return res.status(201).json({
            status: true,
            msg: "User registered successfully",
            user: {
                id: user._id,
                name: user.name,
                email: user.email
            },
            accessToken,
            refreshToken
        });
    } catch (error) {
        console.error("Register Error:", error);
        return res.status(500).json({
            status: false,
            msg: "Internal Server Error"
        });
    }
};

/**
 * @Description Login User
 * @route POST /api/user/login
 * @access Public
 */
export const loginUser = async (req, res) => {
    const { email, password } = req.body;

    if (!email || !password) {
        return res.status(400).json({
            status: false,
            msg: "Please provide email and password"
        });
    }

    try {
        // Find user by email
        const user = await User.findOne({ email });

        if (!user) {
            return res.status(401).json({
                status: false,
                msg: "Invalid credentials"
            });
        }

        // Check password
        const isPasswordValid = await bcrypt.compare(password, user.password);

        if (!isPasswordValid) {
            return res.status(401).json({
                status: false,
                msg: "Invalid credentials"
            });
        }

        // Generate new tokens
        const accessToken = generateAccessToken(user._id);
        const refreshToken = generateRefreshToken(user._id);

        // Update refresh token in database
        user.refreshToken = refreshToken;
        await user.save();

        return res.status(200).json({
            status: true,
            msg: "Login successful",
            user: {
                id: user._id,
                name: user.name,
                email: user.email
            },
            accessToken,
            refreshToken
        });
    } catch (error) {
        console.error("Login Error:", error);
        return res.status(500).json({
            status: false,
            msg: "Internal Server Error"
        });
    }
};

/**
 * @Description Refresh Access Token
 * @route POST /api/user/refresh-token
 * @access Public
 */
export const refreshAccessToken = async (req, res) => {
    const { refreshToken } = req.body;

    if (!refreshToken) {
        return res.status(400).json({
            status: false,
            msg: "Refresh token is required"
        });
    }

    try {
        // Verify refresh token
        const decoded = verifyRefreshToken(refreshToken);

        // Find user and check if refresh token matches
        const user = await User.findById(decoded.id);

        if (!user || user.refreshToken !== refreshToken) {
            return res.status(403).json({
                status: false,
                msg: "Invalid refresh token"
            });
        }

        // Generate new access token
        const newAccessToken = generateAccessToken(user._id);

        return res.status(200).json({
            status: true,
            msg: "Access token refreshed successfully",
            accessToken: newAccessToken
        });
    } catch (error) {
        console.error("Refresh Token Error:", error);

        if (error.name === "TokenExpiredError") {
            return res.status(403).json({
                status: false,
                msg: "Refresh token expired, please login again"
            });
        }

        return res.status(403).json({
            status: false,
            msg: "Invalid refresh token"
        });
    }
};

/**
 * @Description Logout User
 * @route POST /api/user/logout
 * @access Private
 */
export const logoutUser = async (req, res) => {
    try {
        // Clear refresh token from database
        const user = await User.findById(req.user._id);

        if (user) {
            user.refreshToken = null;
            await user.save();
        }

        return res.status(200).json({
            status: true,
            msg: "Logged out successfully"
        });
    } catch (error) {
        console.error("Logout Error:", error);
        return res.status(500).json({
            status: false,
            msg: "Internal Server Error"
        });
    }
};

/**
 * @Description Get Current User Profile
 * @route GET /api/user/profile
 * @access Private
 */
export const getUserProfile = async (req, res) => {
    try {
        const user = await User.findById(req.user._id).select("-password -refreshToken");

        if (!user) {
            return res.status(404).json({
                status: false,
                msg: "User not found"
            });
        }

        return res.status(200).json({
            status: true,
            user
        });
    } catch (error) {
        console.error("Get Profile Error:", error);
        return res.status(500).json({
            status: false,
            msg: "Internal Server Error"
        });
    }
};