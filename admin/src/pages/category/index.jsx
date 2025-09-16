import React, { useState } from "react";
import CategoryInfo from "../../components/pages/categoryPage";
import AddCategoryForm from "../../components/forms/addCategory";

const CategoryPage = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <main id="main" class="main">
        <div className="flex justify-between items-center mb-4">
          <h1 className="">Manage Your Category</h1>
          <div className="">
            <button
              className={`${
                isOpen ? "bg-red-700" : "bg-sky-800"
              } px-3 py-2 text-white rounded font-medium flex gap-2`}
              onClick={() => setIsOpen(!isOpen)}
            >
              {isOpen ? "Close Form" : "Add Category"}
            </button>
          </div>
        </div>
        {isOpen && (
          <>
            <AddCategoryForm />
          </>
        )}
        <CategoryInfo />
      </main>
    </>
  );
};

export default CategoryPage;
