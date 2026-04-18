import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000';

const apiClient = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Product API endpoints
export const productAPI = {
  // Get all products
  getAllProducts: () => apiClient.get('/products'),

  // Get single product by ID
  getProductById: (id) => apiClient.get(`/products/${id}`),

  // Create new product
  createProduct: (data) => apiClient.post('/products', data),

  // Update product
  updateProduct: (id, data) => apiClient.put(`/products/${id}`, data),

  // Delete product
  deleteProduct: (id) => apiClient.delete(`/products/${id}`),
};

export default apiClient;
