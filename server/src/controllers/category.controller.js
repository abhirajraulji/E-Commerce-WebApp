import connection from "../utils/db.js";

export const addCategory = (req, res) => {
  try {
    const { title, description } = req.body;
    if (!title || !description) {
      return res
        .status(400)
        .json({ error: "Title and description are required" });
    }

    const query = "INSERT INTO category (cat_name, cat_desc) VALUES (?, ?)";
    connection.query(query, [title, description], (err, result) => {
      if (err) {
        console.error("Error inserting category:", err);
        return res.status(500).json({ error: "Database error" });
      }
      res.status(201).json({
        id: result.insertId,
        title,
        description,
      });
    });
  } catch (error) {
    console.log(error);
    res.status(500).json({ error: "Internal Server Error" });
  }
};

export const getCategories = (req, res) => {
  try {
    const query = "SELECT * FROM category";

    connection.query(query, (err, results) => {
      if (err) {
        console.error("Error fetching categories:", err);
        return res.status(500).json({ error: "Database error" });
      }

      console.log(results);

      res.status(200).json(results);
      
    });
  } catch (error) {
    console.log(error);
    res.status(500).json({ error: "Internal Server Error" });
  }
};
