import React from "react";
import { Route, Routes } from "react-router-dom";

import Home from "../pages/Home";
import Articles from "../pages/Articles";
import Categories from "../pages/Categories";
import About from "../pages/About";
import Contact from "../pages/Contact";
import StyleGuide from "../pages/StyleGuide";
import Licenses from "../pages/Licenses";
import Changelog from "../pages/Changelog";
import Page404 from "../pages/Page404";
import PasswordProtected from "../pages/PasswordProtected";
import BlogSingle from "../pages/BlogSingle";
import CardCategory from "../pages/CardCategory";

import MainLayout from "../layout/MainLayout";

const AppRoutes = () => {
  return (
    <Routes>
      {/* LAYOUT ROUTE */}
      <Route element={<MainLayout />}>
        {/* MAIN PAGES */}
        <Route path="/" element={<Home />} />

        <Route path="/articles" element={<Articles />} />

        <Route path="/categories" element={<Categories />} />

        <Route path="/about" element={<About />} />

        <Route path="/contact" element={<Contact />} />

        {/* CATEGORY PAGE */}
        <Route path="/category/:categoryName" element={<CardCategory />} />

        {/* BLOG SINGLE */}
        <Route path="/blog/:id" element={<BlogSingle />} />

        {/* DROPDOWN PAGES */}
        <Route path="/style-guide" element={<StyleGuide />} />

        <Route path="/licenses" element={<Licenses />} />

        <Route path="/changelog" element={<Changelog />} />

        <Route path="/passwordprotected" element={<PasswordProtected />} />

        {/* 404 */}
        <Route path="*" element={<Page404 />} />
      </Route>
    </Routes>
  );
};

export default AppRoutes;
