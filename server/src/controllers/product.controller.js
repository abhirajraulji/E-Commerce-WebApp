import connection from "../utils/db.js";

export const addProduct = async (req, res) => {
  try {
    const { name, description, price, category_id, stock } = req.body;
    const image = req.files?.image?.[0]?.filename;

    if (!name || !description || !price || !category_id || !stock) {
      return res.status(400).json({ error: "All fields are required" });
    }

    const query = `INSERT INTO product (name, description, price, category_id, stock, image) VALUES (?, ?, ?, ?, ?, ?)`;
    connection.query(
      query,
      [name, description, price, category_id, stock, image],
      (err, result) => {
        if (err) {
          console.error("Error inserting product:", err);
          return res.status(500).json({ error: "Database error" });
        }
        res.status(201).json({
          success: true,
          id: result.insertId,
          message: "Product added successfully",
        });
      }
    );
  } catch (error) {
    console.log(error);
    res.status(500).json({ error: "Internal Server Error" });
  }
};

export const getProducts = (req, res) => {
  try {
    const query = `
      SELECT 
        p.id,
        p.name,
        p.description,
        p.price,
        p.stock,
        p.image,
        p.created_at,
        c.cat_name
      FROM product p
      JOIN category c ON p.category_id = c.cat_id
    `;

    connection.query(query, (err, results) => {
      if (err) {
        console.error("Error fetching products:", err);
        return res.status(500).json({ error: "Database error" });
      }

      res.status(200).json(results);
    });
  } catch (error) {
    console.log(error);
    res.status(500).json({ error: "Internal Server Error" });
  }
};
