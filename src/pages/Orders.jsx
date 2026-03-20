import { Table, Button, Modal, message } from 'antd';
import { useEffect, useState } from 'react';
import { getOrders, payOrder, cancelOrder } from '../api';

export default function Orders() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetchOrders();
  }, []);

  const fetchOrders = async () => {
    setLoading(true);
    try {
      const { data } = await getOrders();
      setOrders(data);
    } catch (err) {
      message.error('Failed to load orders');
    } finally {
      setLoading(false);
    }
  };

  const handlePay = async (id) => {
    Modal.confirm({
      title: 'Mark order as paid & completed?',
      onOk: async () => {
        try {
          await payOrder(id);
          message.success('Order marked as paid & completed');
          fetchOrders();
        } catch (err) {
          message.error(err.response?.data?.error || 'Failed to pay order');
        }
      },
    });
  };

  const handleCancel = async (id) => {
    Modal.confirm({
      title: 'Cancel this order?',
      onOk: async () => {
        try {
          await cancelOrder(id);
          message.success('Order cancelled & stock restored');
          fetchOrders();
        } catch (err) {
          message.error(err.response?.data?.error || 'Failed to cancel order');
        }
      },
    });
  };

  const columns = [
    { title: 'Order #', dataIndex: 'order_number' },
    { title: 'Customer', dataIndex: 'customer_name' },
    { title: 'Total', dataIndex: 'total_amount' },
    { title: 'Status', dataIndex: 'status' },
    { title: 'Payment', dataIndex: 'payment_status' },
    {
      title: 'Actions',
      render: (_, record) => (
        <>
          <Button type="primary" onClick={() => handlePay(record.id)} style={{ marginRight: 8 }}>
            Pay
          </Button>
          <Button danger onClick={() => handleCancel(record.id)}>Cancel</Button>
        </>
      ),
    },
  ];

  return <Table dataSource={orders} columns={columns} rowKey="id" loading={loading} />;
}