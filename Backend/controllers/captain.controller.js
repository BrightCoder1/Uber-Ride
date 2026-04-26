const captainModel = require("../models/captain.model");
const { validationResult } = require("express-validator")
const captainServices = require("../services/captain.services")


module.exports.registerCaptain = async (req, res, next) => {
    const errors = validationResult(req);

    if (!errors.isEmpty()) {
        return res.status(400).json({ errors: errors.array() });
    }

    const { fullname, email, password, vehicle } = req.body;

    const isCaptainExist = await captainModel.findOne({ email: email });

    if (isCaptainExist) {
        return res.status(400).json({
            message: "Captain with this email already exists"
        })
    }

    const hashPassword = await captainModel.hashpassword(password);

    const captain = await captainServices.registerCaptain({
        firstname: fullname.firstname,
        lastname: fullname.lastname,
        email,
        password: hashPassword,
        color: vehicle.color,
        plate: vehicle.plate,
        capacity: vehicle.capacity,
        vehicleType: vehicle.vehicleType
    })

    const token = captain.generateAuthToken();

    res.status(201).json({
        message: "Captain registered successfully",
        captain,
        token
    })

}

module.exports.loginCaptain = async (req, res, next) => {
    const errors = validationResult(req);

    if (!errors.isEmpty()) {
        return res.status(400).json({ errors: errors.array() });
    }

    const { email, password } = req.body;

    const captain = await captainModel.findOne({
        email: email
    }).select("+password");

    if (!captain) {
        return res.status(400).json({
            message: "Invalid email or password"
        })
    }

    const isPasswordMatch = await captain.comparePassword(password);

    if (!isPasswordMatch) {
        return res.status(400).json({
            message: "Invalid email or password"
        })
    }

    const token = captain.generateAuthToken();

    res.cookie("token", token, {
        expires: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
    });

    res.status(200).json({
        message: "Captain logged in successfully",
        captain,
        token
    })
}


module.exports.getCaptainProfile = async (req, res, next) => {
    console.log(req.captain);

    res.status(200).json({
        message: "Captain profile fetched successfully",
        captain: req.captain
    });

}