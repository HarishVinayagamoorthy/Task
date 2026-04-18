const validateProductData = (req, res, next) => {
  const { Product_Name, Price, Old_Price, Category_type, is_active, description } = req.body;

  // Check required fields
  if (!Product_Name || typeof Product_Name !== 'string' || Product_Name.trim() === '') {
    return res.status(400).json({
      success: false,
      message: 'Product Name is required and must be a string',
    });
  }

  if (!Price || typeof Price !== 'number' || Price < 0) {
    return res.status(400).json({
      success: false,
      message: 'Price is required and must be a non-negative number',
    });
  }

  if (!Old_Price || typeof Old_Price !== 'number' || Old_Price < 0) {
    return res.status(400).json({
      success: false,
      message: 'Old Price is required and must be a non-negative number',
    });
  }

  if (!Category_type) {
    return res.status(400).json({
      success: false,
      message: 'Category is required',
    });
  }

  const validCategories = ['Vegetables', 'Fruits & Nuts', 'Dairy & creams', 'Packages Food', 'Staples'];
  if (!validCategories.includes(Category_type)) {
    return res.status(400).json({
      success: false,
      message: `Invalid category. Must be one of: ${validCategories.join(', ')}`,
    });
  }

  if (typeof is_active !== 'boolean' && is_active !== undefined) {
    return res.status(400).json({
      success: false,
      message: 'is_active must be a boolean',
    });
  }

  if (!description || typeof description !== 'string' || description.trim() === '') {
    return res.status(400).json({
      success: false,
      message: 'Description is required and must be a string',
    });
  }

  next();
};

module.exports = validateProductData;
