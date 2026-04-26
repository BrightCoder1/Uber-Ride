const dotenv = require('dotenv')
dotenv.config()

const mongoose = require("mongoose")
const url = process.env.URL;


const connectToDB = async () => {
    try {
        await mongoose.connect(url);
        console.log("DB Connect Successfully")
    } catch (error) {
        console.log("DB Connection Error",error);
    }
}

module.exports = connectToDB;