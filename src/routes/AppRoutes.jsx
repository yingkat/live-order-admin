import { Routes, Route } from 'react-router-dom';
import Dashboard from '../pages/Dashboard';
import Orders from '../pages/Orders';
import Products from '../pages/Products';
import Customers from '../pages/Customers';
import CreateOrder from '../pages/CreateOrder';
import Login from '../pages/Login';
import PrivateRoute from '../components/PrivateRoute';

export default function AppRoutes() {

  return (
    <Routes>

      <Route path="/login" element={<Login />} />

      <Route path="/" element={
        <PrivateRoute>
          <Dashboard />
        </PrivateRoute>
      } />

      <Route path="/orders" element={
        <PrivateRoute>
          <Orders />
        </PrivateRoute>
      } />

      <Route path="/products" element={
        <PrivateRoute>
          <Products />
        </PrivateRoute>
      } />

      <Route path="/customers" element={
        <PrivateRoute>
          <Customers />
        </PrivateRoute>
      } />

      <Route path="/create-order" element={
        <PrivateRoute>
          <CreateOrder />
        </PrivateRoute>
      } />

    </Routes>
  );
}