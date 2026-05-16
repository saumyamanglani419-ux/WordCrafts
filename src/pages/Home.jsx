import React from "react";
import Hero from "../sections/Hero";
import RecentBlogs from "../sections/RecentBlogs";
import BlogCategories from "../sections/BlogCategories";
import FeaturedBlogs from "../sections/FeaturedBlogs";
import CTA from "../components/CTA";
import PopularBlogs from "../sections/PopularBlogs";
import ImagesSection from "../sections/ImagesSection";

const Home = () => {
  return (
    <div className="overflow-hidden">

      <Hero />

      <RecentBlogs />

      <BlogCategories />

      <FeaturedBlogs />

      <CTA />

      <PopularBlogs />

      <ImagesSection />

    </div>
  );
};

export default Home;