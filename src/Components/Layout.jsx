import React, { useState } from "react";
import Navbar from "./Navbar";
import Sidebar from "./Sidebar";

const Layout = ({ children }) => {
  const [sidebarOpen, setSidebarOpen] = useState(true);

  const toggleSidebar = () => {
    setSidebarOpen(!sidebarOpen);
  };

  return (
    <div>
      {/* TOP NAVBAR */}
      <Navbar toggleSidebar={toggleSidebar} />

      <div className="d-flex">
        {/* LEFT SIDEBAR */}
        {sidebarOpen && (
          <div style={{ width: "240px" }} className="border-end vh-100">
            <Sidebar />
          </div>
        )}

        {/* MAIN CONTENT */}
        <div className="flex-grow-1 p-4">
          {children}
        </div>
      </div>
    </div>
  );
};

export default Layout;
