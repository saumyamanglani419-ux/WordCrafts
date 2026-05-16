import React from "react";
import { useParams } from "react-router-dom";
import { articlesData } from "../data/articlesData";
import FeaturedBlogCard from "../components/FeaturedBlogCard";
import LandingPage from "../components/LandingPage";

const CardCategory = () => {

  const { categoryName } = useParams();

  const filteredBlogs = articlesData.filter(
    (item) => item.category === categoryName,
  );

  return (
    <div className="w-full min-h-screen overflow-hidden">

      <LandingPage title={categoryName} />

      <div className="px-5 sm:px-8 md:px-16 lg:px-24 xl:px-40 py-12 sm:py-16 lg:py-20">

        {/* BLOGS */}
        <div className="flex flex-wrap justify-center lg:justify-start gap-8 sm:gap-10">

          {filteredBlogs.map((blog) => (
            <FeaturedBlogCard
              key={blog.id}
              value={blog}
            />
          ))}

        </div>

      </div>

    </div>
  );
};

export default CardCategory;