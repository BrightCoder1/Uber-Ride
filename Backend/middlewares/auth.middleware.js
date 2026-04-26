const dotenv = require("dotenv")
dotenv.config()
const userModel = require("../models/user.model")
const Blacklist = require("../models/blacklist.model")
const bcrypt = require("bcrypt")
const jwt = require("jsonwebtoken")


module.exports.autheUser = async (req, res, next) => {
    const token = req.cookies.token || req.headers.authorization?.split(" ")[1];
    console.log("Token from middleware:", token);

    const BlacklistedToken = await Blacklist.findOne({ token: token })

    if (BlacklistedToken) {
        return res.status(401).json({
            message: "Unauthorized User"
        })
    }


    if (!token) {
        return res.status(401).json({
            message: "Access denied. No token provided."
        })
    }

    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        const user = await userModel.findById(decoded._id);

        if (!user) {
            return res.status(401).json({
                message: "Invalid token."
            })
        }

        req.user = user;
        next();

    } catch (error) {
        return res.status(401).json({
            message: "Invalid token."
        })
    }
}