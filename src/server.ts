import express, { Application } from "express";
import dotenv from "dotenv";
import { connectDB } from "./config/db";
import authRoutes from "./routes/authRoutes";
import morgan from "morgan";
import cookieParser from "cookie-parser";

// connection to DB
connectDB();

// environment variables
dotenv.config();

// define app
const app: Application = express();

// parse incoming Json request bodies and make them available in req.body
app.use(express.json());

// Parses cookies attached to the client request and makes them available in req.cookies
app.use(cookieParser());

//http request logger for development
app.use(morgan("dev"));

//mount user authentication routes
app.use("/api/users", authRoutes);

export default app;
