import axios from "axios";
import React, { useEffect, useState } from "react";

const ProductInfo = () => {
  const [data, setData] = useState([]);

  useEffect(() => {
    const fetchCategory = async () => {
      try {
        const response = await axios.get("http://localhost:8000/api/product/get");
        setData(response.data);
        console.log(response.data);
      } catch (error) {
        console.log("Fetch error:", error);
      }
    };

    fetchCategory();
  }, []);

  return (
    <div className="p-4">
      {data && data.length > 0 ? (
        <table className="table-auto w-full border border-black text-center">
          <thead className="bg-gray-200">
            <tr>
              <th className="border border-black p-2">ID</th>
              <th className="border border-black p-2">Name</th>
              <th className="border border-black p-2">Description</th>
              <th className="border border-black p-2">Price</th>
              <th className="border border-black p-2">Stock</th>
              <th className="border border-black p-2">Category</th>
              <th className="border border-black p-2">Image</th>
            </tr>
          </thead>
          <tbody>
            {data.map((item, index) => (
              <tr key={index} className="hover:bg-gray-100">
                <td className="border border-black p-2">{item.id}</td>
                <td className="border border-black p-2">{item.name}</td>
                <td className="border border-black p-2">{item.description}</td>
                <td className="border border-black p-2">{item.price}</td>
                <td className="border border-black p-2">{item.stock}</td>
                <td className="border border-black p-2">{item.cat_name}</td>
                <td className="border border-black p-2">
                  <img
                    src={`http://localhost:8000/image/${item.image}`}
                    alt="Product"
                    className="w-20 h-20 object-cover mx-auto"
                  />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      ) : (
        <p className="text-center mt-4">No products found.</p>
      )}
    </div>
  );
};

export default ProductInfo;
