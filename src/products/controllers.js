const Product = require("./models");

const getAll = async (req, res) => {
  try {
    const products = await Product.find();
    return res.status(200).json({
      data: Product,
    });
  } catch (error) {
    console.log(error);
    return res.status(500).json({
      msg: "Internal server Error",
      error: error,
    });
  }
};

const getOne = async (req, res) => {
  try {
    const id = req.params["id"];
    const Product = await Product.findOne({ _id: id });
    if (!Product) return res.json({ msg: "Product not found" });
    return res.status(200).json({ data: Product });
  } catch (error) {
    console.log(error);
    return res.status(500).json({
      msg: "Internal Server Error",
      error: error,
    });
  }
};

const createOne = async (req, res) => {
  try {
    const { products, price, desc, category, brand, discount } = req.body;
    if (!products || !price || !category)
      return res.status(400).json({ msg: "data require" });
    const product = await Product.create({
      products,
      price,
      desc,
      category,
      brand,
      discount,
    });
    res.status(201).json({ msg: "Product created", data: product });
  } catch (error) {
    console.log(error);
    return res.status(500).json({
      msg: "Server Not Found",
      error: error,
    });
  }
};

const updateOne = async (req, res) => {
  try {
    const id = req.params["id"];
    const product = await Product.findbyId(id);

    const { products, price, desc, category, brand, discount, instock } =
      req.body;
    if (!products || !price || !category || !instock)
      return res.status(400).json({ msg: "data required!!" });

    await user.findOneAndUpdate(
      { _id: id },
      { products, price, desc, category, brand, discount, instock }
    );

    res.json({ msg: "user updated successfully!" });
  } catch (error) {
    console.log(error);
    return res.status(500).json({
      msg: "Server Not Found",
      error: error,
    });
  }
};

const deleteOne = async (req, res) => {
  try {
    const id = req.params["id"];

    const result = await Product.findbyIdAndDelete(id);

    res.json({ msg: "Product deleted successfully!" });
  } catch (error) {
    console.log(error);
    return res.status(500).json({
      msg: "Server Not Found",
      error: error,
    });
  }
};

module.exports = { getAll, getOne, createOne, updateOne, deleteOne };
