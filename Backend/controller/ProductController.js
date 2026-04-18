const ProductService = require('../service/ProductService');

class ProductController {
  // GET all products
  static async getAllProducts(req, res) {
    try {
      const result = await ProductService.getAllProducts();
      res.status(200).json(result);
    } catch (error) {
      res.status(500).json({
        success: false,
        message: error.message || 'Server error',
      });
    }
  }

  // GET product by ID
  static async getProductById(req, res) {
    try {
      const { id } = req.params;
      const result = await ProductService.getProductById(id);
      res.status(200).json(result);
    } catch (error) {
      res.status(404).json({
        success: false,
        message: error.message || 'Product not found',
      });
    }
  }

  // POST create new product
  static async createProduct(req, res) {
    try {
      const result = await ProductService.createProduct(req.body);
      res.status(201).json(result);
    } catch (error) {
      res.status(400).json({
        success: false,
        message: error.message || 'Failed to create product',
      });
    }
  }

  // PUT update product
  static async updateProduct(req, res) {
    try {
      const { id } = req.params;
      const result = await ProductService.updateProduct(id, req.body);
      res.status(200).json(result);
    } catch (error) {
      const statusCode = error.message.includes('not found') ? 404 : 400;
      res.status(statusCode).json({
        success: false,
        message: error.message || 'Failed to update product',
      });
    }
  }

  // DELETE product
  static async deleteProduct(req, res) {
    try {
      const { id } = req.params;
      const result = await ProductService.deleteProduct(id);
      res.status(200).json(result);
    } catch (error) {
      res.status(404).json({
        success: false,
        message: error.message || 'Product not found',
      });
    }
  }
}

module.exports = ProductController;
