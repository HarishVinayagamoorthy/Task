import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { productAPI } from '../services/productService';

export default function ProductList() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      setLoading(true);
      const response = await productAPI.getAllProducts();
      setProducts(response.data.data || []);
      setError(null);
    } catch (err) {
      setError('Failed to fetch products');
      console.error('Error fetching products:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this product?')) {
      try {
        await productAPI.deleteProduct(id);
        setProducts(products.filter(p => p.id !== id));
        alert('Product deleted successfully');
      } catch (err) {
        alert('Failed to delete product');
        console.error('Error deleting product:', err);
      }
    }
  };

  if (loading) return <div className="loading">Loading products...</div>;

  if (error) return <div className="alert alert-error">{error}</div>;

  return (
    <div>
      <h2>Products</h2>
      
      {products.length === 0 ? (
        <div className="empty-state">
          <h2>No Products Found</h2>
          <p>Start by adding your first product</p>
        </div>
      ) : (
        <div className="table-container">
          <table>
            <thead>
              <tr>
                <th>Product Name</th>
                <th>Price</th>
                <th>Old Price</th>
                <th>Category</th>
                <th>Active</th>
                <th>Description</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {products.map(product => (
                <tr key={product.id}>
                  <td>{product.Product_Name}</td>
                  <td>${product.Price.toFixed(2)}</td>
                  <td>${product.Old_Price.toFixed(2)}</td>
                  <td>{product.Category_type}</td>
                  <td>{product.is_active ? '✅ Yes' : '❌ No'}</td>
                  <td>{product.description}</td>
                  <td>
                    <div className="actions">
                      <Link to={`/edit-product/${product.id}`} className="btn btn-primary">
                        Edit
                      </Link>
                      <button 
                        className="btn btn-danger"
                        onClick={() => handleDelete(product.id)}
                      >
                        Delete
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
