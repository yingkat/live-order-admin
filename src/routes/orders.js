// check plan limit
const [company] = await connection.query(
  "SELECT plan FROM companies WHERE id = ?",
  [company_id]
);

if (company[0].plan === "starter") {

  const [count] = await connection.query(`
    SELECT COUNT(*) as total
    FROM orders
    WHERE company_id = ?
    AND MONTH(created_at) = MONTH(CURRENT_DATE())
  `, [company_id]);

  if (count[0].total >= 100) {

    throw new Error("Starter plan limit reached (100 orders/month)");     

  }   

}

const io = req.app.get("io");

io.emit("new_order", {
  order_id: orderId,
  message: "New order received"
});