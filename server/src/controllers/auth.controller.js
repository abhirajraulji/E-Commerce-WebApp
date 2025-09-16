import connection from "../utils/db.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

export const register = async (req, res) => {
  try {
    const {
      full_name,
      email,
      password,
      phone_number,
      address,
      city,
      state,
      age,
      postal_code,
      country,
    } = req.body;

    if (!full_name || !email || !password) {
      return res
        .status(400)
        .json({ message: "Full name, email, and password are required" });
    }

    const checkQuery = "SELECT * FROM users WHERE email = ?";
    connection.query(checkQuery, [email], async (err, results) => {
      if (err) {
        console.error("Error checking email:", err);
        return res
          .status(500)
          .json({ message: "Database error", sucess: false });
      }

      if (results.length > 0) {
        return res
          .status(409)
          .json({ message: "Email already in use", sucess: false });
      }

      const hashedPassword = await bcrypt.hash(password, 10);

      const insertQuery = `
        INSERT INTO users 
        (full_name, email, password, phone_number, address, city, state, age, postal_code, country)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`;

      connection.query(
        insertQuery,
        [
          full_name,
          email,
          hashedPassword,
          phone_number,
          address,
          city,
          state,
          age,
          postal_code,
          country,
        ],
        (err, result) => {
          if (err) {
            console.error("Error inserting user:", err);
            return res
              .status(500)
              .json({ message: "Database error", sucess: false });
          }

          res.status(201).json({
            message: "User registered successfully",
            user_id: result.insertId,
            sucess: true,
          });
        }
      );
    });
  } catch (error) {
    console.error("Server error:", error);
    res.status(500).json({ message: "Internal Server Error", sucess: false });
  }
};

export const getUser = async (req, res) => {
  try {
    const query = "SELECT * FROM USERS";

    connection.query(query, (err, results) => {
      if (err) {
        console.error("Error fetching User:", err);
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

export const login = async (req, res) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) {
      return res
        .status(400)
        .json({ message: "E-mail, and password are required" });
    }
    console.log(email, password);

    const checkQuery = "SELECT * FROM users WHERE email = ?";
    connection.query(checkQuery, [email], async (err, results) => {
      if (err) {
        console.error("Error checking email:", err);
        return res
          .status(500)
          .json({ message: "Database error", sucess: false });
      }

      if (results.length < 0) {
        return res
          .status(409)
          .json({ message: "Email not found", sucess: false });
      }

      const hashedPassword = await bcrypt.compare(
        password,
        results[0].password
      );

      if (!hashedPassword) {
        return res
          .status(401)
          .json({ message: "Invalid password", sucess: false });
      }
      console.log(results[0]);

      const token = jwt.sign({ id: results[0].user_id }, process.env.JWT_KEY);
      const user = {
        name: results[0].full_name,
        email: results[0].email,
        id: results[0].user_id,
      };

      res
        .status(200)
        .cookie("accessToken", token, {
          httpOnly: true,
          secure: process.env.NODE_ENV === "production",
          sameSite: process.env.NODE_ENV === "production" ? "none" : "lax",
          maxAge: 7 * 24 * 60 * 60 * 1000,
        })
        .json({ success: true, token, user });

      // res.status(200).json({
      //   message: "User logged in successfully",
      //   user_id: results[0].id,
      //   sucess: true,
      // });
    });
  } catch (error) {
    console.log(error);
    res.status(500).json({ error: "Internal Server Error" });
  }
};