// import jwt from "jsonwebtoken";
// import Distribution from "../models/Distribution.js";

// export const verifyDistributer = async (req, res, next) => {
//     let token;
//     if (
//         req.headers.authorization &&
//         req.headers.authorization.startsWith("Bearer")
//     ) {
//         try {
//             token = req.headers.authorization.split(" ")[1];
//             const decoded = jwt.verify(token.trim(), process.env.SECRET);
//             req.user = await Distribution
//                 .findById(decoded.id)
//                 .select("-password +verificationCode +otpLastSentTime");

//             next();
//         } catch (error) {
//             console.error(error);
//             res.status(401).send("Not authorized, token failed");
//         }
//     }
//     if (!token) {
//         res.status(401).send("Not authorized, no token");
//     }
// };
