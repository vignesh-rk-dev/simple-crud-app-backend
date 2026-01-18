const Product = require("../models/product.model");
//get all
const getProducts = async (req, res) => {
  try {
    const newproduct = await Product.find({});
    res.status(200).json(newproduct);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
//get by id
const getProduct = async (req, res) => {
  try {
    const { id } = req.params;
    const newproduct = await Product.findById(id);
    res.status(200).json(newproduct);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const createProduct = async (req, res) => {
  try {
    const newproduct = await Product.create(req.body);
    res.status(200).json(newproduct);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const updateProduct = async (req, res) => {
  try {
    const { id } = req.params;
    const newproduct = await Product.findByIdAndUpdate(id, req.body);
    if (!newproduct) {
      return res.status(404).json({ message: "product not found." });
    }
    const updatedProduct = await Product.findById(id);
    res.status(200).json(updatedProduct);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const deleteProduct = async (req, res) => {
  try {
    const { id } = req.params;
    const newproduct = await Product.findByIdAndDelete(id);

    if (!newproduct) {
      return res.status(404).json({ message: "product not found." });
    }
    res.status(200).json({ message: "Product deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  getProducts,
  getProduct,
  createProduct,
  updateProduct,
  deleteProduct
};
