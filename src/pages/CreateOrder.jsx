import React, { useState, useEffect } from 'react';
import { Input, Button, Table, message } from 'antd';
import { getProducts, createCustomer, getCustomers, createOrder } from '../api';



export default function CreateOrder() {

  const [productCode, setProductCode] = useState('');

  const [products, setProducts] = useState([]);
  const [customers, setCustomers] = useState([]);
  const [cart, setCart] = useState([]);
  const [customerId, setCustomerId] = useState(null);
  const [orderNumber, setOrderNumber] = useState('');

  useEffect(() => {
    fetchProducts();
    fetchCustomers();
    setOrderNumber(`ORD${Date.now()}`); // simple order number
  }, []);

  const addProductByCode = () => {

  //const product = products.find(
  //  p => p.name.toLowerCase() === productCode.toLowerCase()
  //);

  const product = products.find(
  p => p.sku && p.sku.toLowerCase() === productCode.toLowerCase()
);

  if (!product) {
    message.error("Product not found");
    return;
  }

  addToCart(product);
  setProductCode("");
};

  const fetchProducts = async () => {
    const { data } = await getProducts();
    setProducts(data);
  };

  const fetchCustomers = async () => {
    const { data } = await getCustomers();
    setCustomers(data);
  };

  const addToCart = (product) => {
    setCart(prev => {
      const existing = prev.find(p => p.product_id === product.id);
      if (existing) {
        return prev.map(p =>
          p.product_id === product.id ? { ...p, quantity: p.quantity + 1 } : p
        );
      } else {
        return [...prev, { product_id: product.id, name: product.name, quantity: 1, unit_price: product.price }];
      }
    });
  };

  const removeFromCart = (productId) => {
    setCart(prev => prev.filter(p => p.product_id !== productId));
  };

  const submitOrder = async () => {
    if (!customerId) return message.error('Select a customer');
    if (cart.length === 0) return message.error('Cart is empty');

    try {
      await createOrder({
        customer_id: customerId,
        order_number: orderNumber,
        items: cart.map(p => ({ product_id: p.product_id, quantity: p.quantity }))
      });
      message.success('Order created!');
      setCart([]);
      setOrderNumber(`ORD${Date.now()}`);
    } catch (err) {
      message.error(err.response?.data?.error || 'Failed to create order');
    }
  };

  const columns = [
    { title: 'Product', dataIndex: 'name', key: 'name' },
    { title: 'Quantity', dataIndex: 'quantity', key: 'quantity' },
    { title: 'Unit Price', dataIndex: 'unit_price', key: 'unit_price' },
    {
      title: 'Action', key: 'action',
      render: (_, record) => (
        <Button danger onClick={() => removeFromCart(record.product_id)}>Remove</Button>
      )
    }
  ];

  return (
    <div style={{ padding: '20px' }}>
      <h2>Live Order Entry</h2>

      <div style={{ marginBottom: '10px' }}>
        <label>Customer:</label>
        <select onChange={e => setCustomerId(e.target.value)} value={customerId || ''}>
          <option value="" disabled>Select customer</option>
          {customers.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
        </select>
      </div>

      <div style={{ marginBottom: '15px' }}>
  <Input
    placeholder="Scan / type product code"
    value={productCode}
    onChange={(e) => setProductCode(e.target.value)}
    onPressEnter={addProductByCode}
    style={{ width: "300px" }}
  />
</div>

      <div style={{ marginBottom: '10px' }}>
        <label>Products:</label>
        {products.map(p => (
          <Button key={p.id} style={{ margin: '2px' }} onClick={() => addToCart(p)}>
           {p.sku} {p.name} (RM {p.price})
          </Button>
        ))}
      </div>

      <h3>Cart</h3>
      <Table dataSource={cart} columns={columns} rowKey="product_id" pagination={false} />

      <Button type="primary" style={{ marginTop: '10px' }} onClick={submitOrder}>
        Submit Order
      </Button>
    </div>
  );
}