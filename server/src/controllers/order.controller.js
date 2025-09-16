import connection from "../utils/db.js";

export const placeOrder = async (req, res) => {
  const { user_id, shipping_address } = req.body;

  if (!user_id) {
    return res
      .status(400)
      .json({ message: "User ID and shipping address are required." });
  }

  try {
    const getCartQuery = `
      SELECT cart.product_id, cart.quantity, product.price
      FROM cart
      JOIN product ON cart.product_id = product.id
      WHERE cart.user_id = ?
    `;

    connection.query(getCartQuery, [user_id], async (err, cartItems) => {
      if (err) {
        console.error("Error fetching cart:", err);
        return res
          .status(500)
          .json({ message: "Database error while fetching cart." });
      }

      if (cartItems.length === 0) {
        return res.status(400).json({ message: "Cart is empty." });
      }

      let totalAmount = 0;
      cartItems.forEach((item) => {
        totalAmount += item.price * item.quantity;
      });

      const insertOrderQuery = `
        INSERT INTO orders (user_id, total_amount, shipping_address)
        VALUES (?, ?, ?)
      `;

      connection.query(
        insertOrderQuery,
        [user_id, totalAmount, shipping_address],
        (err, orderResult) => {
          if (err) {
            console.error("Error inserting order:", err);
            return res
              .status(500)
              .json({ message: "Database error while creating order." });
          }

          const orderId = orderResult.insertId;

          const orderItemsData = cartItems.map((item) => [
            orderId,
            item.product_id,
            item.quantity,
            item.price,
          ]);

          const insertItemsQuery = `
          INSERT INTO order_items (order_id, product_id, quantity, price)
          VALUES ?
        `;

          connection.query(
            insertItemsQuery,
            [orderItemsData],
            (err, itemsResult) => {
              if (err) {
                console.error("Error inserting order items:", err);
                return res
                  .status(500)
                  .json({
                    message: "Database error while adding order items.",
                  });
              }

              const clearCartQuery = DELETE FROM cart WHERE user_id = ?;
              connection.query(clearCartQuery, [user_id]);

              return res.status(201).json({
                message: "Order placed successfully.",
                order_id: orderId,
                total: totalAmount,
                items: cartItems,
              });
            }
          );
        }
      );
    });
  } catch (error) {
    console.error("Unexpected error:", error);
    res.status(500).json({ message: "Internal Server Error" });
  }
};

export const getUserOrders = async (req, res) => {
  const { user_id } = req.body;

  if (!user_id) {
    return res.status(400).json({ message: "User ID is required" });
  }

  const orderQuery = `
    SELECT o.order_id, o.total_amount, o.shipping_address, o.created_at,
           oi.product_id, p.name AS product_name, p.image, oi.quantity, oi.price
    FROM orders o
    JOIN order_items oi ON o.order_id = oi.order_id
    JOIN product p ON oi.product_id = p.id
    WHERE o.user_id = ?
    ORDER BY o.order_id DESC
  `;

  connection.query(orderQuery, [user_id], (err, results) => {
    if (err) {
      console.error("Error fetching user orders:", err);
      return res.status(500).json({ message: "Database error" });
    }

    // Group by order
    const orders = {};
    results.forEach((row) => {
      if (!orders[row.order_id]) {
        orders[row.order_id] = {
          order_id: row.order_id,
          total_amount: row.total_amount,
          shipping_address: row.shipping_address,
          created_at: row.created_at,
          items: [],
        };
      }

      orders[row.order_id].items.push({
        product_id: row.product_id,
        product_name: row.product_name,
        image: row.image,
        quantity: row.quantity,
        price: row.price,
      });
    });

    res.status(200).json({ success: true, orders: Object.values(orders) });
  });
};

export const getAllOrders = async (req, res) => {
  const orderQuery = `
    SELECT o.order_id, o.total_amount, o.shipping_address, o.created_at,
           u.user_id, u.full_name, u.email,
           oi.product_id, p.name AS product_name, p.image, oi.quantity, oi.price
    FROM orders o
    JOIN users u ON o.user_id = u.user_id
    JOIN order_items oi ON o.order_id = oi.order_id
    JOIN product p ON oi.product_id = p.id
    ORDER BY o.order_id DESC
  `;

  connection.query(orderQuery, (err, results) => {
    if (err) {
      console.error("Error fetching all orders:", err);
      return res.status(500).json({ message: "Database error" });
    }

    // Group by order
    const orders = {};
    results.forEach((row) => {
      if (!orders[row.order_id]) {
        orders[row.order_id] = {
          order_id: row.order_id,
          total_amount: row.total_amount,
          shipping_address: row.shipping_address,
          created_at: row.created_at,
          user: {
            user_id: row.user_id,
            full_name: row.full_name,
            email: row.email,
          },
          items: [],
        };
      }

      orders[row.order_id].items.push({
        product_id: row.product_id,
        product_name: row.product_name,
        image: row.image,
        quantity: row.quantity,
        price: row.price,
      });
    });

    res.status(200).json({ success: true, orders: Object.values(orders) });
  });
};