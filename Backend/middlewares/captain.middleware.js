const dotenv = require("dotenv");
dotenv.config()
const jwt = require("jsonwebtoken");
const captainModel = require("../models/captain.model");

module.exports.captainauth = async (req, res, next) => {
    const token = req.cookies.token || req.headers.authorization?.split(" ")[1];
    console.log("Token from middleware:", token);

    if (!token) {
        return res.status(401).json({
            message: "Access denied. No token provided."
        })
    }


    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        const captain = await captainModel.findById(decoded._id);

        if (!captain) {
            return res.status(401).json({
                message: "Invalid token."
            })
        }

        req.captain = captain;
        next();
    } catch (error) {
        return res.status(401).json({
            message: "Invalid token."
        })
    }
}