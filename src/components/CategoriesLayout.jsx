import React from "react";
import { blogCategoriesData } from "../data/BlogCategories";
import { Link } from "react-router-dom";

const CategoriesLayout = () => {
  return (
    <div className="w-full h-fit bg-white flex flex-wrap justify-center items-center gap-y-4 sm:gap-y-6 gap-x-4 sm:gap-x-6 px-5 sm:px-10 md:px-20 lg:px-32 xl:px-40 py-12 sm:py-16 lg:py-10">
      {blogCategoriesData.map((value, index) => {
        return (
          <Link
            to={`/category/${value}`}
            key={index}
            className="w-fit border border-gray-200 rounded-xl px-4 sm:px-5 lg:px-6 py-3 sm:py-4 flex items-center gap-1 text-[13px] sm:text-sm font-semibold text-black transition-all duration-300 hover:bg-black hover:text-white"
          >
            {value}
          </Link>
        );
      })}
    </div>
  );
};

export default CategoriesLayout;
