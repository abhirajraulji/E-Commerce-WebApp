import React, { useEffect } from "react";
import { useState } from "react";
import { motion } from "framer-motion";
import axios from "axios";
import toast from "react-hot-toast";
import useUserStore from "../zustand/zustand";
// http://localhost:8000/api/cart/add
function Home() {
  const [product, setData] = useState([]);
  const { user, setUser, logout } = useUserStore();

  useEffect(() => {
    try {
      const fetchCategory = async () => {
        try {
          const data = await axios.get("http://localhost:8000/api/product/get");
          setData(data.data);
          console.log(data.data);
        } catch (error) {
          console.log(error);
        }
      };

      fetchCategory();
    } catch (error) {
      console.log(error);
    }
  }, []);

  const addToCart = async (productId) => {
    try {
      if (!user) {
        toast.error("Please log in to add items to the cart.");
        return;
      }
      if (!productId) {
        toast.error("Invalid product ID.");
        return;
      }
      await axios.post("http://localhost:8000/api/cart/add", {
        userId: user.id,
        productId,
        quantity: 1,
      });
      alert("Product added to cart successfully!");
    } catch (error) {
      console.log(error);
      toast.error("Failed to add product to cart. Please try again.");
    }
  };

  return (
    <>
      <div class="breadcrumb-area bg-image-3 ptb-150">
        <div className="breadcrumb-area bg-orange-100 ptb-150 min-h-screen flex items-center justify-center">
          <div className="container">
            <div className="slider-content text-left">
              <div className="product-content text-left">
                {/* Animated Headings */}
                <motion.h1
                  className="text-4xl font-bold text-orange-600 mb-4 animate"
                  initial={{ opacity: 0, y: -50 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8 }}
                >
                  Find Your Perfect Outfit!
                </motion.h1>

                <motion.h1
                  className="text-2xl font-semibold text-orange-700 animate"
                  initial={{ opacity: 0, x: 50 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 1 }}
                >
                  Elevate Your Style with Velvoura – Quality You Can Trust
                </motion.h1>

                {/* Animated Button */}
                <motion.div
                  className="slider-btn mt-6"
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.5 }}
                >
                  <a
                    className="bg-orange-600 text-white px-6 py-3 rounded-lg text-lg font-semibold shadow-md hover:bg-orange-700 transition duration-300"
                    href="shop"
                  >
                    Shop Now
                  </a>
                </motion.div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div class="container">
        <div class="featured-product-active hot-flower owl-carousel product-nav">
          <div class="product-wrapper">
            <div class="product-img">
              <a href="product-details.html">
                <img alt="" src="assets/img/product/product-1.jpg" />
              </a>
              <span>-20%</span>
              <div class="product-action">
                <a class="action-wishlist" href="#" title="Wishlist">
                  <i class="ion-android-favorite-outline"></i>
                </a>
                <a class="action-cart" href="#" title="Add To Cart">
                  <i class="ion-ios-shuffle-strong"></i>
                </a>
                <a
                  class="action-compare"
                  href="#"
                  data-target="#exampleModal"
                  data-toggle="modal"
                  title="Quick View"
                >
                  <i class="ion-ios-search-strong"></i>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div class="blog-area bg-image-1 pt-90 pb-70">
        <div class="container">
          <div class="product-top-bar section-border mb-55">
            <div class="section-title-wrap text-center">
              <h3 class="section-title">New Products</h3>
            </div>
          </div>
        </div>
        <div class="container">
          <div class="row">
            {product.map((item, index) => (
              <div class="col-lg-4 col-md-6" key={index}>
                <div class="blog-single mb-30">
                  <div class="blog-thumb">
                    <img
                      src={`http://localhost:8000/image/${item.image}`}
                      height="300"
                      width="300px"
                      alt=""
                      style={{ borderRadius: "20px" }}
                    />

                    <div class="product-content text-left">
                      <div class="product-hover-style">
                        <div class="product-title">
                          <h4>
                            <a href="product-details.html">{item.name}</a>
                          </h4>
                        </div>
                      </div>
                      <div class="product-price-wrapper">
                        <span>
                          <i class="fa fa-rupee"></i>
                          {item.price}
                        </span>
                      </div>
                    </div>
                    <div class="cart-hover">
                      <button
                        type="login"
                        name="cart"
                        class="btn btn-success"
                        onClick={() => {
                          addToCart(item.id);
                        }}
                      >
                        +Add to Cart
                      </button>
                    </div>

                    <div class="blog-content pt-25"></div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div class="blog-area bg-image-1 pt-90 pb-70">
        <div class="container">
          <div class="product-top-bar section-border mb-55">
            <div class="section-title-wrap text-center">
              <h3 class="section-title">Our Best-Seller</h3>
            </div>
          </div>
        </div>
        <div class="container">
          <div class="row">
            <div class="col-lg-4 col-md-6">
              <div class="blog-single mb-30">
                <div class="blog-thumb">
                  <img
                    src="#"
                    height="300"
                    width="300px"
                    alt=""
                    style={{ borderRadius: "20px" }}
                  />
                </div>

                <div class="product-content text-left">
                  <div class="product-hover-style">
                    <div class="product-title">
                      <h4>
                        <a href="product-details.html">Men Shirt</a>
                      </h4>
                    </div>
                  </div>
                  <div class="product-price-wrapper">
                    <span>
                      <i class="fa fa-rupee"></i>1200
                    </span>
                  </div>
                </div>
                <div class="cart-hover">
                  <button type="login" name="cart" class="btn btn-success">
                    <a href="cart">+Add to Cart</a>
                  </button>
                </div>

                <div class="blog-content pt-25"></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
export default Home;
