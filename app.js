import express from "express";
import { fileURLToPath } from "url";
import { dirname } from "path";
const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);
import dotenv from "dotenv";
dotenv.config({ path: "./config.env" });
import morgan from "morgan";

import orderRouter from "./routes/orderRoutes.js";

// PORT
const PORT = process.env.PORT || 3000;

const app = express();
// MIDDLEWARES

if (process.env.NODE_ENV === "development") app.use(morgan("dev"));

app.use(express.json()); // it lies between request and response and allow us to read and modify the incoming request data

app.use(express.static(`${__dirname}/public`));

app.use("/api/v1/orders", orderRouter);

app.set("query parser", "extended");

export { app, PORT, __dirname };
