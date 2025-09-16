import React from "react";
import useUserStore from "../zustand/zustand";

function Header() {
  const { user, setUser, logout } = useUserStore();

  return (
    <>
      <header class="header-area gray-bg clearfix">
        <div class="header-bottom">
          <div class="container">
            <div class="row">
              <div class="col-lg-2 col-md-4 col-4">
                <div class="logo">
                  <a href="home">
                    <img
                      src="assets/img/logo/logo1.jpg"
                      height="100px"
                      width="100px"
                    />
                  </a>
                </div>
              </div>
              <div class="col-lg-9 col-md-8 col-6">
                <div class="header-bottom-right">
                  <div class="main-menu">
                    <nav>
                      <ul>
                        <li class="top-hover">
                          <a href="/">home</a>
                        </li>
                        <li>
                          <a href="/about">about</a>
                        </li>
                        <li class="mega-menu-position top-hover">
                          <a href="shop">Shop</a>
                          <ul class="mega-menu">
                            <li>Men</li>
                            <li>Women</li>
                          </ul>
                        </li>

                        <li>
                          <a href="#">contact</a>
                        </li>
                        {user ? (
                          <>
                          
                            <li>
                              <button
                                name="login"
                                class="btn-btn success"
                                onClick={logout}
                              >
                                logout
                              </button>
                            </li>
                          </>
                        ) : (
                          <>
                            <li>
                              <a href="/login">Login</a>
                            </li>
                            <li>
                              <a href="/register">Register</a>
                            </li>
                          </>
                        )}
                      </ul>
                    </nav>
                  </div>

                  <div class="header-cart">
                    <a href="cart">
                      <div class="cart-icon">
                        <i class="ti-shopping-cart"></i>
                      </div>
                    </a>

                    <div class="shopping-cart-btn"></div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div class="mobile-menu-area">
            <div class="mobile-menu">
              <ul class="menu-overflow">
                <li>
                  <a href="#">HOME</a>
                </li>
              </ul>

              <li>
                <a href="login"> Register </a>
              </li>
            </div>
          </div>
        </div>
      </header>
    </>
  );
}
export default Header;
