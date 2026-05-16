import React from "react";
import RecentBlogBigCard from "../components/RecentBlogBigCard";
import RecentBlogSmallCard from "../components/RecentBlogSmallCard";
import { RecentBlog } from "../data/RecentBlog";
import Heading from "../components/Heading";

const RecentBlogs = () => {
  return (
    <div className="w-full min-h-screen px-5 sm:px-8 md:px-16 lg:px-24 xl:px-40 py-12 sm:py-16">

      {/* HEADING */}
      <Heading className="mt-6 sm:mt-10 mb-8 sm:mb-10">
        Recent Blogs
      </Heading>

      <div className="w-full flex flex-col lg:flex-row justify-between gap-10">

        {/* BIG CARD */}
        <div className="w-full lg:w-[48%] flex justify-center lg:justify-start">
          <RecentBlogBigCard value={RecentBlog[0]} />
        </div>

        {/* SMALL CARDS */}
        <div className="w-full lg:w-[48%] flex flex-col gap-5">

          {RecentBlog.slice(1).map((value) => (
            <RecentBlogSmallCard
              key={value.id}
              value={value}
            />
          ))}

        </div>

      </div>

    </div>
  );
};

export default RecentBlogs;