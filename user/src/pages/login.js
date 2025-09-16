import axios from "axios";
import React, { useState } from "react";
import toast from "react-hot-toast";
import useUserStore from "../zustand/zustand";
import { redirect } from "react-router-dom";

function Login() {
  const { user, setUser, logout } = useUserStore();

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });
  const [loading, setLoading] = useState(false);
  const handleSubmit = async () => {
    setLoading(true);
    try {
      const res = await axios.post(
        "http://localhost:8000/api/auth/login",
        formData
      );

      toast.success("Account created successfully!");
      console.log(res.data.user);
      
      setUser(res.data.user);
      console.log(res.data.user);
      setFormData({ email: "", password: "" });
      redirect("/")
    } catch (error) {
      toast.error(error.response?.data?.message || "Registration failed");
    } finally {
      setLoading(false);
    }
  };
  return (
    <>
      <div class="breadcrumb-area bg-image-3 ptb-150">
        <div class="container">
          <div class="breadcrumb-content text-center">
            <div class="product-content text-left">
              <h3>LOGIN</h3>
              <ul>
                <li>
                  <a href="home">Home</a>
                </li>
                <li class="active">Login</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
      <div class="login-register-area ptb-100">
        <div class="container">
          <div class="row">
            <div class="col-lg-7 col-md-12 ml-auto mr-auto">
              <div class="login-register-wrapper">
                <div class="login-register-tab-list nav">
                  <a class="active" data-toggle="tab" href="#lg1">
                    <h4> login </h4>
                  </a>
                  <a data-toggle="tab" href="#lg2">
                    <h4> register </h4>
                  </a>
                </div>
                <div class="tab-content">
                  <div id="lg1" class="tab-pane active">
                    <div class="login-form-container" onSubmit={handleSubmit}>
                      <div class="login-register-form">
                        <input
                          type="email"
                          name="Email"
                          value={formData.email}
                          onChange={(e) =>
                            setFormData({ ...formData, email: e.target.value })
                          }
                          id="email1"
                          placeholder="email"
                        />
                        <input
                          type="password"
                          name="password"
                          id="password1"
                          value={formData.password}
                          onChange={(e) =>
                            setFormData({
                              ...formData,
                              password: e.target.value,
                            })
                          }
                          placeholder="Password"
                        />

                        <div class="button-box">
                          <div class="login-toggle-btn"></div>
                          <div class="card-action">
                            <button
                              type="submit"
                              name="login"
                              class="btn-btn success"
                              onClick={handleSubmit}
                            >
                              {loading ? "Loading.." : "Login"}
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div id="lg2" class="tab-pane">
                    <div class="login-form-container">
                      <div class="login-register-form">
                        <input
                          type="text"
                          name="user_name"
                          id="user_name"
                          placeholder="Name"
                        />
                        <input
                          type="number"
                          name="contact_no"
                          id="contact_no"
                          placeholder="Contact No."
                        />
                        <input
                          type="email"
                          name="email"
                          id="email"
                          placeholder="Email"
                        />
                        <input
                          type="password"
                          name="password"
                          id="password"
                          placeholder="Password"
                        />

                        <input
                          type="date"
                          name="dob"
                          id="dob"
                          placeholder="dob"
                        />
                        <label for="Gender">select your Gender:</label>
                        <select name="gender" id="gender" class="form-control">
                          <option value="male">male</option>
                          <option value="female">female</option>
                        </select>
                        <br></br>
                        <br></br>

                        <textarea
                          name="text"
                          placeholder="Address"
                          id="address"
                          class="form-control"
                        ></textarea>
                        <br></br>
                        <div class="card-action">
                          <button
                            type="login"
                            name="register"
                            class="btn btn-success"
                          >
                            Register
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
export default Login;
