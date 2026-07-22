import fs from "fs";
import mongoose from "mongoose";
import dotenv from "dotenv";
dotenv.config({ path: "./config.env" });
import { Order } from "./../../models/orderModel.js";
import { fileURLToPath } from "url";
import { dirname } from "path";
const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const DATABASE = process.env.DB.replace("<PASSWORD>", process.env.DB_PASS);
mongoose.connect(DATABASE).then((con) => {});

const orders = JSON.parse(fs.readFileSync(`${__dirname}/orders.json`, "utf-8"));

// DELETE DB

const deleteData = async function () {
  try {
    await Order.deleteMany();
    console.log("Database successfuly deleted");
    process.exit();
  } catch (err) {
    console.log(err.message);
  }
};

// Export Data

const exportData = async function () {
  try {
    await Order.create(orders);
    console.log("Data successfuly uploaded in DB");
    process.exit();
  } catch (err) {
    console.log(err.message);
  }
};

if (process.argv[2] === "--export") {
  exportData();
} else if (process.argv[2] === "--delete") {
  deleteData();
}
