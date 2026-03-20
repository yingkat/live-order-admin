import axios from 'axios';

//localStorage.setItem("token", "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6MSwiY29tcGFueV9pZCI6Miwicm9sZSI6ImFkbWluIiwiaWF0IjoxNzcyODU2MDc5LCJleHAiOjE3NzI4ODQ4Nzl9.pZGnzuwMrBAir6SXhBt8AeTp02Pvaree626D6QlrfQA");

const API = axios.create({
  baseURL: 'http://localhost:5000'
});

// 自动加 token
API.interceptors.request.use((req) => {
  const token = localStorage.getItem("token");

  if (token) {
    req.headers.Authorization = `Bearer ${token}`;
  }

  return req;
});

API.interceptors.response.use(
  (response) => response,
  (error) => {

    if (error.response && error.response.status === 401) {

      localStorage.removeItem("token");

      window.location.href = "/login";

    }

    return Promise.reject(error);
  }
);

// Orders
export const getOrders = () => API.get('/orders');
export const payOrder = (id) => API.put(`/orders/${id}/pay`);
export const cancelOrder = (id) => API.put(`/orders/${id}/cancel`);
export const createOrder = (data) => API.post('/orders', data);

// Products
export const getProducts = () => API.get('/products');
export const createProduct = (data) => API.post('/products', data);
export const updateProduct = (id, data) => API.put(`/products/${id}`, data);
export const deleteProduct = (id) => API.delete(`/products/${id}`);

// Customers
export const getCustomers = () => API.get('/customers');  
export const createCustomer = (data) => API.post('/customers', data);

// Dashboard
export const getDashboardOverview = () => API.get('/dashboard/overview');
export const getSalesTrend = () => API.get('/dashboard/sales-trend');

export default API;