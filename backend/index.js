import express from "express";
import dotenv from "dotenv";
dotenv.config();
import connectDB from "./config/db.js";
import cookieParser from "cookie-parser";
import authRouter from "./routes/auth.routes.js";
import cors from "cors";

const app = express();

const port = process.env.PORT || 5000;

//golobal middleware convert all to json and cookie parser 
app.use(express.json());
app.use(cookieParser());
// api/auth middleware front
app.use("/api/auth", authRouter);

app.listen(port, () => {
    connectDB();
    console.log(`Server is running on port ${port}`);
})