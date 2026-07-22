import fs from "fs";
import { Order } from "./../models/orderModel.js";
import orderView from "./../views/orderView.js";
import { fileURLToPath } from "url";
import { dirname } from "path";
const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

// const orders = JSON.parse(
//   fs.readFileSync(`${__dirname}/../dev-data/data/orders.json`),
// );

const homePage = function (orders) {
  const html = fs.readFileSync(`${__dirname}/../public/index.html`);
};

const getAllOrders = async function (req, res) {
  try {
    // Filtering
    const queryObj = structuredClone(req.query);
    const excludedFields = ["page", "sort", "fields", "limit"];
    excludedFields.forEach((el) => delete queryObj[el]);

    let queryStr = JSON.stringify(queryObj);
    queryStr = queryStr.replace(/\b(lte|lt|gte|gt)\b/g, (match) => `$${match}`);
    console.log(queryStr);
    let query = Order.find(JSON.parse(queryStr));

    // Sort

    if (req.query.sort) {
      const sortBy = req.query.sort.split(",").join(" ");
      query = query.sort(sortBy);
    } else {
      query = query.sort("comanda.descarcare.data comanda.descarcare.ora");
    }

    // Select
    if (req.query.fields) {
      const fields = req.query.fields.split(",").join("");
      query = query.select(fields);
    }
    // Pagination
    // const page = +req.query.page || 1;
    // const limit = +req.query.limit || 5;
    // const skip = (page - 1) * limit;
    // query = query.skip(skip).limit(limit);

    // if (req.query.page) {
    //   const numOrders = await Order.countDocuments();
    //   if (skip >= numOrders) throw new Error("Pagina aceasta nu exista");
    // }

    // EXECUTE
    const orders = await query;

    res.status(200).json({
      status: "success",
      results: orders.length,
      data: { orders },
    });
  } catch (err) {
    res.status(404).json({
      status: "fail",
      message: err.message,
    });
  }
};

const getOrder = async function (req, res) {
  try {
    const order = await Order.findById(req.params.id);

    res.status(200).json({
      status: "success",
      data: { order },
    });
  } catch (err) {
    res.status(404).json({
      status: "fail",
      message: err.message,
    });
  }
};

const deleteOrder = async function (req, res) {
  try {
    const order = await Order.findByIdAndDelete(req.params.id);
    console.log(req.params, req.body);
    res.status(200).json({
      status: "success",
      data: { order },
    });
  } catch (err) {
    res.status(404).json({
      status: "fail",
      message: "Couldn't find the order",
    });
  }
};

const createOrder = async function (req, res) {
  try {
    const order = await Order.create(req.body);
    console.log(req.body);
    res.status(200).json({
      status: "success",
      data: { order },
    });
  } catch (err) {
    res.status(404).json({
      status: "fail",
      message: err.message,
    });
  }
};

const updateOrder = async function (req, res) {
  try {
    const order = await Order.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });
    res.status(200).json({
      status: "success",
      data: { order },
    });
  } catch (err) {
    res.status(404).json({
      status: "fail",
      message: err.message,
    });
  }
};

export { getAllOrders, createOrder, deleteOrder, getOrder, updateOrder };
