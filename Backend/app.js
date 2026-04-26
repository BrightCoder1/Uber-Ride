const dotenv = require("dotenv")
dotenv.config();
const express = require("express")
const cors = require("cors");
const app = express()
const connectToDB = require("./db/db.js");
const userRoute = require("./routes/user.routes.js")
const cookieParser = require("cookie-parser")
const captainRoute = require("./routes/captain.routes.js")


app.use(cookieParser())
app.use(express.json())
app.use(express.urlencoded({ extended: true }))

connectToDB();
app.use(cors());

app.use("/users", userRoute)
app.use("/captains", captainRoute);

module.exports = app;