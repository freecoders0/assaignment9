import React from "react";

import { Outlet } from "react-router";
import Footer from "../component/Footer/Footer";
import Nabbar from "../component/Navbar/Navbar";

const Mainlayout = () => {
  return (
    <div>
      <div className="flex flex-col  h-screen ">
        <Nabbar></Nabbar>
        <div className="flex-1">
          <Outlet></Outlet>
        </div>
        <Footer></Footer>
      </div>
    </div>
  );
};

export default Mainlayout;
