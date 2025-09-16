import React from "react";
import { NavLink } from "react-router-dom";

const Sidebar = () => {
  return (
    <aside id="sidebar" className="sidebar">
      <ul className="sidebar-nav" id="sidebar-nav">
        <li className="nav-item">
          <NavLink
            to="/dashboard"
            end
            className={({ isActive }) =>
              isActive ? "nav-link active bg-sky-300" : "nav-link collapsed"
            }
          >
            <i className="bi bi-grid"></i>
            <span>Dashboard</span>
          </NavLink>
        </li>

        <li className="nav-item">
          <NavLink
            to="/dashboard/product"
            className={({ isActive }) =>
              isActive ? "nav-link active" : "nav-link collapsed"
            }
          >
            <i className="bi bi-menu-button-wide"></i>
            <span>Product</span>
          </NavLink>
        </li>

        <li className="nav-item">
          <NavLink
            to="/dashboard/category"
            className={({ isActive }) =>
              isActive ? "nav-link active" : "nav-link collapsed"
            }
          >
            <i className="bi bi-layout-text-window-reverse"></i>
            <span>Category</span>
          </NavLink>
        </li>
      </ul>
    </aside>
  );
};

export default Sidebar;
