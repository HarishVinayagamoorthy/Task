import { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { useNavigate, useParams } from 'react-router-dom';
import { productAPI } from '../services/productService';

const CATEGORIES = [
  'Vegetables',
  'Fruits & Nuts',
  'Dairy & creams',
  'Packages Food',
  'Staples'
];

export default function EditProduct() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const { register, handleSubmit, formState: { errors }, reset } = useForm({
    defaultValues: {
      Product_Name: '',
      Price: '',
      Old_Price: '',
      Category_type: '',
      is_active: true,
      description: ''
    }
  });

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        setLoading(true);
        const response = await productAPI.getProductById(id);
        const product = response.data.data;
        reset({
          Product_Name: product.Product_Name,
          Price: product.Price,
          Old_Price: product.Old_Price,
          Category_type: product.Category_type,
          is_active: product.is_active,
          description: product.description
        });
        setError(null);
      } catch (err) {
        setError('Failed to load product');
        console.error('Error loading product:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchProduct();
  }, [id, reset]);

  const onSubmit = async (data) => {
    try {
      const productData = {
        ...data,
        Price: parseFloat(data.Price),
        Old_Price: parseFloat(data.Old_Price),
        is_active: data.is_active === true || data.is_active === 'on'
      };

      await productAPI.updateProduct(id, productData);
      alert('Product updated successfully!');
      navigate('/');
    } catch (err) {
      console.error('Error updating product:', err);
      alert(`Error: ${err.response?.data?.message || 'Failed to update product'}`);
    }
  };

  if (loading) return <div className="loading">Loading product...</div>;
  if (error) return <div className="alert alert-error">{error}</div>;

  return (
    <div>
      <h2>Edit Product</h2>
      <form onSubmit={handleSubmit(onSubmit)}>
        <div className="form-group">
          <label>Product Name *</label>
          <input
            type="text"
            {...register('Product_Name', { required: 'Product Name is required' })}
            placeholder="Enter product name"
          />
          {errors.Product_Name && <span className="error-message">{errors.Product_Name.message}</span>}
        </div>

        <div className="form-group">
          <label>Price *</label>
          <input
            type="number"
            step="0.01"
            {...register('Price', { required: 'Price is required', min: { value: 0, message: 'Price must be positive' } })}
            placeholder="Enter price"
          />
          {errors.Price && <span className="error-message">{errors.Price.message}</span>}
        </div>

        <div className="form-group">
          <label>Old Price *</label>
          <input
            type="number"
            step="0.01"
            {...register('Old_Price', { required: 'Old Price is required', min: { value: 0, message: 'Old Price must be positive' } })}
            placeholder="Enter old price"
          />
          {errors.Old_Price && <span className="error-message">{errors.Old_Price.message}</span>}
        </div>

        <div className="form-group">
          <label>Category type *</label>
          <select
            {...register('Category_type', { required: 'Category is required' })}
          >
            <option value="">Select a category</option>
            {CATEGORIES.map(cat => (
              <option key={cat} value={cat}>{cat}</option>
            ))}
          </select>
          {errors.Category_type && <span className="error-message">{errors.Category_type.message}</span>}
        </div>

        <div className="form-group">
          <div className="checkbox-group">
            <input
              type="checkbox"
              id="is_active"
              {...register('is_active')}
            />
            <label htmlFor="is_active">is active</label>
          </div>
        </div>

        <div className="form-group">
          <label>description *</label>
          <textarea
            {...register('description', { required: 'Description is required' })}
            placeholder="Enter product description"
          />
          {errors.description && <span className="error-message">{errors.description.message}</span>}
        </div>

        <div className="form-buttons">
          <button type="submit" className="btn btn-success">Update Product</button>
          <button type="button" className="btn btn-secondary" onClick={() => navigate('/')}>Cancel</button>
        </div>
      </form>
    </div>
  );
}
