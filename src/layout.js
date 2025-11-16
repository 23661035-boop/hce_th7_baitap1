import React from "react";
import { Outlet } from "react-router-dom";
import Chitletsanpham from "./Chitletsanpham";

function Layout() {
  return (
    <div
      style={{ minHeight: "100vh", display: "flex", flexDirection: "column" }}
    >
      <Chitletsanpham />
      <main style={{ flex: 1 }}>
        <Outlet />
      </main>
      <footer
        style={{
          backgroundColor: "#2c3e50",
          color: "white",
          textAlign: "center",
          padding: "20px",
          marginTop: "50px",
        }}
      >
        <p>© 2024 Super Đỉnh Fashion. All rights reserved.</p>
        <p>Hotline: 0900 123 456 - Email: contact@superdinhfashion.com</p>
      </footer>
    </div>
  );
}

export default Layout;
