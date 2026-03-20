import { Menu } from "antd";
import { Link, useNavigate } from "react-router-dom";

export default function Navbar() {

  const navigate = useNavigate();

  const logout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };

  return (
    <Menu mode="horizontal">

      <Menu.Item key="dashboard">
        <Link to="/">Dashboard</Link>
      </Menu.Item>

      <Menu.Item key="orders">
        <Link to="/orders">Orders</Link>
      </Menu.Item>

      <Menu.Item key="products">
        <Link to="/products">Products</Link>
      </Menu.Item>

      <Menu.Item key="customers">
        <Link to="/customers">Customers</Link>
      </Menu.Item>

      <Menu.Item key="live">
        <Link to="/create-order">Live Order</Link>
      </Menu.Item>

      <Menu.Item key="logout" onClick={logout}>
        Logout
      </Menu.Item>

    </Menu>
  );
}