import React from "react";
import Heading from "../components/Heading";
import CategoriesLayout from "../components/CategoriesLayout";

const BlogCategories = () => {
  return (
    <div className="w-full h-auto px-5 sm:px-8 md:px-16 lg:px-24 xl:px-40 flex flex-col gap-8 sm:gap-10 py-12 sm:py-16">

      <Heading className="text-center mt-4 sm:mt-6">
        Blog Categories
      </Heading>

      <CategoriesLayout />

    </div>
  );
};

export default BlogCategories;