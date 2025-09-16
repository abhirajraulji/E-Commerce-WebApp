import connection from "../utils/db.js";

export const addToCart = async (req, res) => {
  try {
    const { userId, productId, quantity } = req.body;
    console.log(userId, productId, quantity);

    if (!userId || !productId) {
      return res
        .status(400)
        .json({ message: "User ID and Product ID are required" });
    }

    const insertQuery =
      "INSERT INTO cart (user_id, product_id,quantity) VALUES (?, ?,?)";
    connection.query(
      insertQuery,
      [userId, productId, quantity],
      (err, results) => {
        if (err) {
          console.error("Error adding to cart:", err);
          return res.status(500).json({ message: "Database error" });
        }

        res.status(201).json({ message: "Product added to cart successfully" });
      }
    );
  } catch (error) {
    console.log(error);
    res.status(500).json({ error: "Internal Server Error" });
  }
};

export const getMyCart = async (req, res) => {
  try {
    const { user_id } = req.body;

    const checkQuery = `
      SELECT 
        cart.product_id,
        SUM(cart.quantity) AS quantity,
        product.name,
        product.price,
        product.image
      FROM cart
      JOIN product ON cart.product_id = product.id
      WHERE cart.user_id = ?
      GROUP BY cart.product_id, product.name, product.price, product.image
    `;

    connection.query(checkQuery, [user_id], (err, results) => {
      if (err) {
        console.error("Error fetching cart details:", err);
        return res
          .status(500)
          .json({ message: "Database error", success: false });
      }

      if (results.length === 0) {
        return res
          .status(404)
          .json({ message: "Cart is empty", success: false });
      }

      res.status(200).json({
        message: "Cart fetched successfully!",
        results,
        success: true,
      });
    });
  } catch (error) {
    console.error("Unexpected error:", error);
    res.status(500).json({ message: "Internal Server Error", success: false });
  }
};

