import React from "react";
import { Outlet } from "react-router";
import Navbar from "../Navbar";




const Mainlayout = () => {
  return (
    <div className="space-y-10">
      <div>
      <Navbar />
      <Outlet />
    </div>
   
    </div>
  );
};

export default Mainlayout;
