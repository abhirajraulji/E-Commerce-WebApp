import React, { useState } from "react";
import axios from "axios";
import toast from "react-hot-toast";

const AddCategoryForm = () => {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    await axios.post("http://localhost:8000/api/category/add", {
      title,
      description,
    });

    toast.success("Successfully created!");
    setLoading(false);
    setTitle("");
    setDescription("");
  };

  return (
    <div className="text-white bg-sky-900 p-5 mb-5 rounded shadow-md">
      <p className="text-2xl font-bold mb-4">Add Category</p>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-sm font-medium mb-1">Title</label>
          <input
            type="text"
            className="w-full px-3 py-2 text-black rounded border-2 border-amber-100"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
          />
        </div>

        <div>
          <label className="block text-sm font-medium mb-1">Description</label>
          <textarea
            className="w-full px-3 py-2 text-black rounded border-2 border-amber-100"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            required
          ></textarea>
        </div>

        <button
          type="submit"
          className="bg-white text-sky-900 font-semibold py-2 px-4 rounded hover:bg-gray-200"
        >
          {loading ? "Loading" : "Add Category"}
        </button>
      </form>
    </div>
  );
};

export default AddCategoryForm;
