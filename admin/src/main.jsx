import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Toaster } from "react-hot-toast";
import App from "./App.jsx";
import Dashboard from "./pages/dashboard/index.jsx";
import ProductPage from "./pages/product/index.jsx";
import DashboardLandingPage from "./components/pages/dashboardLandingPage.jsx";
import CategoryPage from "./pages/category/index.jsx";
import AuthPage from "./pages/auth/index.jsx";
import RegisterPage from "./components/pages/auth/registerPage.jsx";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <Toaster position="top-center" F />

    <BrowserRouter>
      <Routes>
        <Route path="/" element={<App />}>
          {" "}
        </Route>
        <Route path="/auth" element={<AuthPage />}>
          <Route path="register" element={<RegisterPage />} />
          <Route
            path="login"
            element={
              <>
                <p>login page</p>
              </>
            }
          />{" "}
        </Route>
        <Route path="/dashboard" element={<Dashboard />}>
          <Route index element={<DashboardLandingPage />} />
          <Route path="product" element={<ProductPage />} />
          <Route path="category" element={<CategoryPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  </StrictMode>
);
