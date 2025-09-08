import Product from "../models/Product.js";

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

export const update = async (req, res, next) => {
  const { id, ...updates } = req.body;
  console.log(updates.name);
  const updatedProduct = await Product.findByIdAndUpdate(id, updates, {
    new: true,
    runValidators: true
  });
  return res.status(200).json({
    data: updatedProduct
  })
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


export const findPrice  = async (req, res) => {
    // const { price } = req.body
    // const test = await Product.find({price: {$gt: price}})
    // console.log(test);
    // return res.status(200).json({
    //   data: test
    // })

    const {name} = req.body
    const test = await Product.find({name: {$regex: name}})
    return res.status(200).json({
      data: test
    })

}