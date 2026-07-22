import express from "express";
import fs from "fs";
import {
  getAllOrders,
  getOrder,
  createOrder,
  deleteOrder,
  updateOrder,
} from "../controllers/orderController.js";

const router = express.Router();

router.route("/").get(getAllOrders).post(createOrder);
router.route("/:id").get(getOrder).patch(updateOrder).delete(deleteOrder);

export default router;
