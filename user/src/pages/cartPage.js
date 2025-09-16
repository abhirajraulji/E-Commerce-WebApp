import axios from "axios";
import React, { useEffect, useState } from "react";
import useUserStore from "../zustand/zustand";

const CartPage = () => {
  const [data, setData] = useState([]);
  const { user } = useUserStore();

  useEffect(() => {
    const fetchCart = async () => {
      try {
        const response = await axios.post(
          "http://localhost:8000/api/cart/get",
          {
            user_id: user?.id,
          }
        );
        setData(response.data.results);
        console.log(response.data);
      } catch (error) {
        console.error("Fetch error:", error);
      }
    };

    if (user?.id) fetchCart();
  }, [user]);

  const placeOrder = async () => {
    try {
      alert("Place Order Successfully!")
    } catch (error) {
      console.log(error);

    }
  }

  return (
    <div style={{ padding: "20px" }}>
      <h2 style={{ marginBottom: "20px" }}>🛒 My Cart</h2>

      {data.length === 0 ? (
        <p>No items in cart</p>
      ) : (
        <table style={styles.table}>
          <thead>
            <tr>
              <th>Image</th>
              <th>Product</th>
              <th>Price (₹)</th>
              <th>Quantity</th>
              <th>Total (₹)</th>
            </tr>
          </thead>
          <tbody>
            {data.map((item, index) => (
              <tr key={index}>
                <td>
                  <img
                    src={`http://localhost:8000/image/${item.image}`}
                    alt={item.name}
                    style={{
                      width: "60px",
                      height: "60px",
                      objectFit: "cover",
                      borderRadius: "8px",
                    }}
                  />
                </td>
                <td>{item.name}</td>
                <td>{item.price}</td>
                <td>{item.quantity}</td>
                <td>{item.price * item.quantity}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
      <button onClick={placeOrder}>Place Order</button>
    </div>
  );
};

const styles = {
  table: {
    width: "100%",
    borderCollapse: "collapse",
    backgroundColor: "#fff",
    boxShadow: "0 4px 8px rgba(0, 0, 0, 0.05)",
  },
  th: {
    padding: "12px",
    borderBottom: "1px solid #ddd",
    textAlign: "left",
    backgroundColor: "#f4f4f4",
  },
  td: {
    padding: "12px",
    borderBottom: "1px solid #eee",
  },
};

export default CartPage;
