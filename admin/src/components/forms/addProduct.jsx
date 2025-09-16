import React, { useState } from "react";
import toast from "react-hot-toast";
import axios from "axios";
import { useEffect } from "react";

const AddProduct = () => {
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [price, setPrice] = useState("");
  const [category, setCategory] = useState("");
  const [stock, setStock] = useState("");
  const [image, setImage] = useState(null);
  const [loading, setLoading] = useState(false);
  const [categorylist, setCategoryList] = useState([]);

  const fetchCategory = async () => {
    try {
      const data = await axios.get("http://localhost:8000/api/category/get");
      setCategoryList(data.data);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    fetchCategory();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();

    setLoading(true);

    const formData = new FormData();
    formData.append("name", name);
    formData.append("description", description);
    formData.append("price", price);
    formData.append("category_id", category);
    formData.append("stock", stock);
    if (image) formData.append("image", image);

    await axios.post("http://localhost:8000/api/product/add", formData, {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    });

    toast.success("Successfully created!");
    setLoading(false);

    setName("");
    setDescription("");
    setPrice("");
    setCategory("");
    setStock("");
    setImage(null);
  };

  return (
    <div className="text-white bg-sky-900 p-5 mb-5 rounded shadow-md ">
      <p className="text-2xl font-bold mb-4">Add Product</p>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block mb-1">Product Name</label>
          <input
            type="text"
            className="w-full px-3 py-2  rounded border-2 border-amber-100"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />
        </div>

        <div>
          <label className="block mb-1">Description</label>
          <textarea
            className="w-full px-3 py-2  rounded border-2 border-amber-100"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            required
          />
        </div>

        <div className="flex gap-4">
          <div>
            <label className="block mb-1">Price (₹)</label>
            <input
              type="number"
              className="w-full px-3 py-2  rounded border-2 border-amber-100"
              value={price}
              onChange={(e) => setPrice(e.target.value)}
              required
            />
          </div>

          <div>
            <label className="block mb-1">Category</label>
            <select
              className="w-full px-3 py-2 rounded border-2 border-amber-100"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              required
            >
              <option value="">Select Category</option>
              {categorylist.map((cat) => (
                <option
                  key={cat.cat_id}
                  value={cat.cat_id}
                  className="text-black"
                >
                  {cat.cat_name}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block mb-1">Stock</label>
            <input
              type="number"
              className="w-full px-3 py-2 rounded border-2 border-amber-100"
              value={stock}
              onChange={(e) => setStock(e.target.value)}
              required
            />
          </div>
        </div>

        <div>
          <label className="block mb-1">Image</label>
          <input
            type="file"
            className="w-full border-2 border-amber-100 rounded px-3 py-2"
            accept="image/*"
            onChange={(e) => setImage(e.target.files[0])}
          />
        </div>

        <button
          type="submit"
          className="bg-white text-sky-900 font-semibold py-2 px-4 rounded hover:bg-gray-200 "
        >
          {loading ? "Loading" : "Add Product"}
        </button>
      </form>
    </div>
  );
};

export default AddProduct;
