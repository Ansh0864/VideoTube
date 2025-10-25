// require('dotenv').config({path: './env'})
import dotenv from "dotenv"
import connectDB from "./db/index.js";
import {app} from './app.js'
dotenv.config({
    path: './.env'
})



connectDB()
.then(() => {
    // Ensure the server listen call is the only thing here.
    app.listen(process.env.PORT || 8000, () => {
        console.log(`⚙️ Server is running at port : ${process.env.PORT}`);
    })
    
    // Safety net for Express errors, if needed
    app.on("error", (error) => {
        console.log("EXPRESS ERROR: ", error);
        throw error
    })
})
.catch((err) => {
    console.log("MONGO db connection FAILED !!! ", err);
    process.exit(1)
})