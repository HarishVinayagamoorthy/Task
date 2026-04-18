const prisma = require('../config/prisma');

class ProductService {
  // Get all products
  static async getAllProducts() {
    try {
      const products = await prisma.product.findMany({
        orderBy: { createdAt: 'desc' },
      });
      return {
        success: true,
        data: products,
        message: 'Products retrieved successfully',
      };
    } catch (error) {
      throw {
        success: false,
        message: error.message,
      };
    }
  }

  // Get product by ID
  static async getProductById(id) {
    try {
      const product = await prisma.product.findUnique({
        where: { id },
      });
      if (!product) {
        throw {
          success: false,
          message: 'Product not found',
        };
      }
      return {
        success: true,
        data: product,
        message: 'Product retrieved successfully',
      };
    } catch (error) {
      throw {
        success: false,
        message: error.message,
      };
    }
  }

  // Create new product
  static async createProduct(productData) {
    try {
      const product = await prisma.product.create({
        data: {
          Product_Name: productData.Product_Name,
          Price: parseFloat(productData.Price),
          Old_Price: parseFloat(productData.Old_Price),
          Category_type: productData.Category_type,
          is_active: productData.is_active !== undefined ? productData.is_active : true,
          description: productData.description,
        },
      });
      return {
        success: true,
        data: product,
        message: 'Product created successfully',
      };
    } catch (error) {
      throw {
        success: false,
        message: error.message,
      };
    }
  }

  // Update product
  static async updateProduct(id, productData) {
    try {
      const product = await prisma.product.update({
        where: { id },
        data: {
          Product_Name: productData.Product_Name,
          Price: parseFloat(productData.Price),
          Old_Price: parseFloat(productData.Old_Price),
          Category_type: productData.Category_type,
          is_active: productData.is_active !== undefined ? productData.is_active : true,
          description: productData.description,
        },
      });
      return {
        success: true,
        data: product,
        message: 'Product updated successfully',
      };
    } catch (error) {
      throw {
        success: false,
        message: error.message,
      };
    }
  }

  // Delete product
  static async deleteProduct(id) {
    try {
      const product = await prisma.product.delete({
        where: { id },
      });
      return {
        success: true,
        data: product,
        message: 'Product deleted successfully',
      };
    } catch (error) {
      throw {
        success: false,
        message: error.message,
      };
    }
  }
}

module.exports = ProductService;

