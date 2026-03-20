import { Table, Button, Modal, InputNumber, Input, Form, message } from 'antd';
import { useEffect, useState } from 'react';
import { getProducts, createProduct, updateProduct, deleteProduct } from '../api';

export default function Products() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(false);
  const [modalVisible, setModalVisible] = useState(false);
  const [editing, setEditing] = useState(null);

  const [form] = Form.useForm();

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    setLoading(true);
    try {
      const { data } = await getProducts();
      setProducts(data);
    } catch (err) {
      message.error('Failed to load products');
    } finally {
      setLoading(false);
    }
  };

  const openModal = (product = null) => {
    setEditing(product);
    form.setFieldsValue(product || { name: '', price: 0, stock: 0 });
    setModalVisible(true);
  };

  const handleSave = async () => {
    try {
      const values = await form.validateFields();
      if (editing) {
        await updateProduct(editing.id, values);
        message.success('Product updated');
      } else {
        await createProduct(values);
        message.success('Product created');
      }
      setModalVisible(false);
      fetchProducts();
    } catch (err) {
      message.error(err.response?.data?.error || 'Failed to save product');
    }
  };

  const handleDelete = async (id) => {
    Modal.confirm({
      title: 'Delete this product?',
      onOk: async () => {
        try {
          await deleteProduct(id);
          message.success('Product deleted');
          fetchProducts();
        } catch (err) {
          message.error(err.response?.data?.error || 'Failed to delete product');
        }
      },
    });
  };

  const columns = [
    { title: 'Name', dataIndex: 'name' },
    { title: 'Price', dataIndex: 'price' },
    { title: 'Stock', dataIndex: 'stock' },
    { title: 'Active', dataIndex: 'is_active', render: val => val ? 'Yes' : 'No' },
    {
      title: 'Actions',
      render: (_, record) => (
        <>
          <Button type="link" onClick={() => openModal(record)}>Edit</Button>
          <Button type="link" danger onClick={() => handleDelete(record.id)}>Delete</Button>
        </>
      ),
    },
  ];

  return (
    <>
      <Button type="primary" onClick={() => openModal()} style={{ marginBottom: 16 }}>Add Product</Button>
      <Table dataSource={products} columns={columns} rowKey="id" loading={loading} />

      <Modal
        title={editing ? 'Edit Product' : 'Add Product'}
        visible={modalVisible}
        onOk={handleSave}
        onCancel={() => setModalVisible(false)}
      >
        <Form form={form} layout="vertical">
          <Form.Item name="name" label="Product Name" rules={[{ required: true }]}>
            <Input />
          </Form.Item>
          <Form.Item name="price" label="Price (RM)" rules={[{ required: true }]}>
            <InputNumber min={0} style={{ width: '100%' }} />
          </Form.Item>
          <Form.Item name="stock" label="Stock" rules={[{ required: true }]}>
            <InputNumber min={0} style={{ width: '100%' }} />
          </Form.Item>
        </Form>
      </Modal>
    </>
  );
}