import React from "react";
import { Outlet } from "react-router-dom";
import Sidebar from "../components/Sidebar";
import "../cssFile/home.css";
import { useSelector } from "react-redux";

function Home() {
  const { handleScreen } = useSelector((state) => state.notes);

  return (
    <div className="home-container">
      <Sidebar />
      <div
        className={`main-container ${
          handleScreen ? "show-main-container" : ""
        }`}
      >
        <Outlet />
      </div>
    </div>
  );
}

export default Home;
