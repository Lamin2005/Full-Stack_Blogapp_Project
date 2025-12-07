import React from "react";
import Navbar from "../components/Navbar.jsx";
import { Outlet } from "react-router-dom";

function Main() {
  return (
    <>
      <Navbar />
      <section className="main">
        <Outlet />
      </section>
    </>
  );
}

export default Main;
