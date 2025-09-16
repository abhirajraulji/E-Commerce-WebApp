import React, { useState } from "react";
import ProductInfo from "../../components/pages/productPage";
import AddProduct from "../../components/forms/addProduct";

const ProductPage = () => {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <>
      <main id="main" className="main mt-32">
        <div className="flex justify-between items-center mb-4">
          <h1 className="">Manage Your Product</h1>
          <div className="">
            <button
              className={`${
                isOpen ? "bg-red-700" : "bg-sky-800"
              } px-3 py-2 text-white rounded font-medium flex gap-2`}
              onClick={() => setIsOpen(!isOpen)}
            >
              {isOpen ? "Close Form" : "Add Product"}
            </button>
          </div>
        </div>
        {isOpen && (
          <>
            <AddProduct />
          </>
        )}
        <ProductInfo />
      </main>
    </>
  );
};

export default ProductPage;
