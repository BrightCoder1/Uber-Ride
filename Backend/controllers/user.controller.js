const userModel = require("../models/user.model")
const { validationResult } = require("express-validator")
const userService = require("../services/user.service")
const Blacklist = require("../models/blacklist.model")


module.exports.registerUser = async (req, res, next) => {
    const errors = validationResult(req);

    if (!errors.isEmpty()) {
        return res.status(400).json({
            errors: errors.array()
        })
    }

    const { fullname, email, password } = req.body;

    const isUserExist = await userModel.findOne({ email: email });

    if (isUserExist) {
        return res.status(400).json({
            message: "User with this email already exists"
        })
    }


    const hashpassword = await userModel.hashpassword(password)

    const user = await userService.createUser
        ({
            firstname: fullname.firstname,
            lastname: fullname.lastname,
            email,
            password: hashpassword
        })

    // token generation
    const token = user.generateAuthToken();

    res.status(201).json({
        message: "User registered successfully",
        user,
        token
    })
}


module.exports.loginUser = async (req, res, next) => {
    const errors = validationResult(req);

    if (!errors.isEmpty()) {
        return res.status(400).json({
            errors: errors.array()
        })
    }

    const { email, password } = req.body;

    // console.log(req.body); 

    const user = await userModel.findOne({ email }).select("+password");

    if (!user) {
        return res.status(400).json({
            message: "Invalid email or password"
        })
    }

    const isMatch = await user.comparePassword(password);

    if (!isMatch) {
        return res.status(400).json({
            message: "Invalid email or password"
        })
    }

    const token = user.generateAuthToken();
    res.cookie("token", token);

    res.status(200).json({
        message: "User logged in successfully",
        user,
        token
    })
}

module.exports.getProfile = async (req, res, next) => {
    console.log(req.user);
    return res.status(200).json({
        message: "User profile fetched successfully",
        user: req.user
    })
}


module.exports.logoutUser = async (req, res, next) => {
    const token = req.cookies.token || req.headers.authorization?.split(" ")[1];

    await Blacklist.create({ token });

    res.clearCookie("token");

    return res.status(200).json({
        message: "User logged out successfully"
    })
}