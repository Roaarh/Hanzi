import React, { useState } from "react";
import { useNavigate, Outlet } from "react-router-dom";
import "../styles/Admin-panel.css";


export default function AdminLayout() {
  const navigate = useNavigate();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);


  return (
    <div className="admin-root">
      <button
        className="admin-hamburger"
        onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
      >
        <span></span>
        <span></span>
        <span></span>
      </button>


      <div className="admin-layout">
        <aside
          className={`admin-sidebar ${
            isMobileMenuOpen ? "sidebar-open" : ""
          }`}
        >
          <div className="admin-sidebar-top">
            <h2 className="admin-sidebar-title">Admin Panel</h2>
          </div>


          <nav className="admin-nav">
            <button
              className="admin-nav-link active"
              onClick={() => navigate("/admin/dashboard")}
            >
              Dashboard
            </button>


            <button
              className="admin-nav-link"
              onClick={() => navigate("/admin/reservations")}
            >
              Reservations
            </button>
          </nav>
        </aside>


        <main className="admin-main">
          <Outlet />
        </main>
      </div>
    </div>
  );
}