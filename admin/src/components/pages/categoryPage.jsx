import axios from "axios";
import React, { useEffect, useState } from "react";

const CategoryInfo = () => {
  const [data, setData] = useState([]);

  useEffect(() => {
    const fetchCategory = async () => {
      try {
        const response = await axios.get("http://localhost:8000/api/category/get");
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
            </tr>
          </thead>
          <tbody>
            {data.map((item, index) => (
              <tr key={index} className="hover:bg-gray-100">
                <td className="border border-black p-2">{item.cat_id}</td>
                <td className="border border-black p-2">{item.cat_name}</td>
                <td className="border border-black p-2">{item.cat_desc}</td>
              </tr>
            ))}
          </tbody>
        </table>
      ) : (
        <p className="text-center mt-4">No categories found.</p>
      )}
    </div>
  );
};

export default CategoryInfo;
