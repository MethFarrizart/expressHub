import Product from "../models/Product.js";

export const get = async (req, res, next) => {};

export const store = async (req, res, next) => {
  console.log(req.body);
  const { name, qty, price } = req.body;

  try {
    const product = new Product({ name, qty, price });
    await product.save();
    return res.status(200).json({
      message: "Product created successfully",
      data: product,
    });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ message: "Something Went Wrong" });
  }
};

export const update = async (req, res, next) => {};

export const destroy = async (req, res, next) => {};
