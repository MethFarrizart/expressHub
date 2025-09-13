import Product from "../models/Product.js";
import mongoose from "mongoose";

export const get = async (req, res) => {
  const data = await Product.find().sort({ _id: -1 });
  return res.status(200).json({
    message: "Products fetched successfully",
    data: data,
  });
};

export const store = async (req, res) => {
  const { name, qty, price } = req.body;

  try {
    const productData = new Product({ name, qty, price });
    await productData.save();

    return res.status(200).json({
      message: "Product created successfully",
      data: productData,
    });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ message: "Something Went Wrong" });
  }
};

export const update = async (req, res) => {
  const { id, ...update } = req.body;

  if (!mongoose.Types.ObjectId.isValid(id)) {
    return res.status(400).json({ message: "Invalid product ID format" });
  }

  if (update.qty == 0) {
    return res.status(500).json({ message: "Qty should be > 0" });
  } else if (update.price == 0) {
    return res.status(500).json({ message: "Price should be > 0" });
  }

  if (!update.qty || !update.price) {
    return res.status(400).json({ message: "Qty and Price Must Required" });
  }

  const product = await Product.findById(id);
  if (!product) {
    return res.status(500).json({ message: "Product Not Found" });
  }

  Object.assign(product, update);

  await product.save();

  return res.status(200).json({
    data: product,
  });
};

export const destroy = async (req, res, next) => {
  try {
    await Product.deleteMany({});
    return res
      .status(200)
      .json({ message: "All products deleted successfully" });
  } catch (error) {
    next(error);
  }
};

export const findPrice = async (req, res) => {
  // const { price } = req.body
  // const test = await Product.find({price: {$gt: price}})
  // console.log(test);
  // return res.status(200).json({
  //   data: test
  // })

  const { name } = req.body;
  const test = await Product.find({ name: { $regex: name } });
  return res.status(200).json({
    data: test,
  });
};
