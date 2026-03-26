import express from "express";
import passport from "passport";
import cookieParser from "cookie-parser";
import dotenv from "dotenv";
import sessionsRouter from "./routes/sessions.router.js";
import { initializePassport } from "./config/passport.config.js";

dotenv.config();

const app = express();

app.use(express.json());
app.use(cookieParser());

initializePassport();
app.use(passport.initialize());

app.use("/api/sessions", sessionsRouter);

export default app;