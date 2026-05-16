import React from "react";
import { articlesData } from "../data/ArticlesData";
import FeaturedBlogCard from "./FeaturedBlogCard";

const ArticlesCard = () => {
  return (
    <div className="w-full min-h-screen flex flex-wrap justify-center xl:justify-between gap-y-10 gap-x-6 pt-20 md:pt-30 lg:pt-40 px-5 sm:px-8 md:px-12 lg:px-20 xl:px-40">
      
      {articlesData.map((value) => (
        <FeaturedBlogCard
          key={value.id}
          value={value}
        />
      ))}

    </div>
  );
};

export default ArticlesCard;