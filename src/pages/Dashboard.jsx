import { useEffect, useState } from 'react';
import { Card, Row, Col, Button } from 'antd';
import { getDashboardOverview, getSalesTrend } from '../api';
import { Line } from 'react-chartjs-2';
import { Chart as ChartJS, CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Legend } from 'chart.js';
import socket from '../socket';


ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Legend);

export default function Dashboard() {

  const [overview, setOverview] = useState({});
  const [trend, setTrend] = useState([]);
  const [lastComment, setLastComment] = useState(null);

  useEffect(() => {
    fetchOverview();
    fetchTrend();

    socket.on("new_order", (data) => {
      console.log("Realtime order:", data);
    });

    socket.on("new_comment", (comment) => {
      console.log("Realtime FB comment order:", comment);
      setLastComment(comment);
    });

    return () => {
      socket.off("new_order");
      socket.off("new_comment");
    };
  }, []);

  const logout = () => {
    localStorage.removeItem("token");
    window.location.href = "/login";
  };

  const fetchOverview = async () => {
    const { data } = await getDashboardOverview();
    setOverview(data);
  };

  const fetchTrend = async () => {
    const { data } = await getSalesTrend();
    setTrend(data);
  };

  const chartData = {
    labels: trend.map(t => t.date),
    datasets: [{
      label: 'Sales',
      data: trend.map(t => t.sales),
      borderColor: 'blue',
      backgroundColor: 'lightblue',
    }]
  };

  return (
    <div style={{ padding: '20px' }}>

      {/* Top Bar */}
      <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "20px" }}>
        <h2>Dashboard</h2>
        <Button danger onClick={logout}>
          Logout
        </Button>
      </div>

      <Row gutter={16}>
        <Col span={6}><Card title="Total Orders">{overview.total?.total_orders || 0}</Card></Col>
        <Col span={6}><Card title="Total Sales">RM {overview.total?.total_sales || 0}</Card></Col>
        <Col span={6}><Card title="Pending Orders">{overview.pending?.pending_orders || 0}</Card></Col>
        <Col span={6}><Card title="Top Product">{overview.top_products?.[0]?.name || '-'}</Card></Col>
      </Row>

      <Card title="Sales Trend" style={{ marginTop: '20px' }}>
        <Line data={chartData} />
      </Card>

      <Card title="Last FB Comment" style={{ marginTop: '20px' }}>
        {lastComment ? (
          <div>
            <p><strong>User:</strong> {lastComment.user || '-'} </p>
            <p><strong>Message:</strong> {lastComment.message || '-'}</p>
          </div>
        ) : (
          <p>No comments received yet.</p>
        )}
      </Card>

    </div>
  );
}