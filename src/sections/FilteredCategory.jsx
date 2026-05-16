import React from "react";
import { categoriesData } from "../data/CategoriesData";
import { articlesData } from "../data/ArticlesData";
import FeaturedBlogCard from "../components/FeaturedBlogCard";
import HeadingWithButton from "../components/HeadingWithButton";

const FilteredCategory = () => {
  return (
    <div className="w-full min-h-screen px-5 sm:px-8 md:px-16 lg:px-24 xl:px-40 py-6 sm:py-10">

      {/* LOOPING ALL CATEGORIES */}
      {categoriesData.map((category) => {

        // FILTERING ACCORDING TO CATEGORIES
        const filteredBlogs = articlesData.filter(
          (blog) => blog.category === category,
        );

        return (
          <div
            key={category}
            className="mb-12 sm:mb-16"
          >

            {/* CATEGORY HEADING */}
            <HeadingWithButton>
              {category}
            </HeadingWithButton>

            {/* CARDS */}
            <div className="flex flex-wrap justify-center lg:justify-start gap-6 sm:gap-8">

              {filteredBlogs.map((blog) => (
                <FeaturedBlogCard
                  key={blog.id}
                  value={blog}
                />
              ))}

            </div>

          </div>
        );
      })}
    </div>
  );
};

export default FilteredCategory;