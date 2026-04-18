const express = require('express');
const ProductController = require('../controller/ProductController');
const validateProductData = require('../middleware/validateProduct');

const router = express.Router();

// GET all products
router.get('/products', ProductController.getAllProducts);

// GET product by ID
router.get('/products/:id', ProductController.getProductById);

// POST create new product
router.post('/products', validateProductData, ProductController.createProduct);

// PUT update product
router.put('/products/:id', validateProductData, ProductController.updateProduct);

// DELETE product
router.delete('/products/:id', ProductController.deleteProduct);

module.exports = router;
