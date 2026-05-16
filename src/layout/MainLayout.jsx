import React from "react";
import { Outlet } from "react-router-dom";

import Navbar from "../components/Navbar";
import Footer from "../sections/Footer";
import FollowUs from "../sections/FollowUs";

const MainLayout = () => {
  return (
    <>
      <Navbar />

      {/* ALL PAGE CONTENT WILL COME HERE */}
      <Outlet />
      <FollowUs />
      <Footer />
    </>
  );
};

export default MainLayout;
