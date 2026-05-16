import { CalendarDays, Clock3 } from "lucide-react";
import React from "react";
import Button from "./Button";
import { Link } from "react-router-dom";

const FeaturedBlogCard = ({ value }) => {
  return (
    <div className="w-full max-w-[375px] rounded-4xl flex flex-col gap-4">

      {/* IMAGE WRAPPER */}
      <div className="relative w-full">

        {/* IMAGE LINK */}
        <Link
          to={`/blog/${value.id}`}
          className="rounded-4xl block w-full h-[220px] sm:h-[240px] lg:h-[260px] overflow-hidden"
        >
          <img
            className="w-full h-full object-cover rounded-4xl hover:scale-110 transition-transform duration-500"
            src={`/${value.image}`}
            alt=""
          />
        </Link>

        {/* CATEGORY LINK */}
        <Link
          to={`/category/${value.category}`}
          className="absolute top-4 left-4 text-[12px] sm:text-sm bg-white px-3 sm:px-4 py-2 rounded-lg font-medium"
        >
          {value.category}
        </Link>

      </div>

      {/* TITLE */}
      <Link to={`/blog/${value.id}`}>
        <h2 className="text-[20px] font-semibold leading-tight hover:text-gray-700 transition">
          {value.title}
        </h2>
      </Link>

      {/* DATE & TIME */}
      <div className="flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-6 text-[13px] sm:text-[14px] text-gray-800">

        <div className="flex items-center gap-1">
          <CalendarDays size={18} />
          <p>{value.date}</p>
        </div>

        <div className="flex items-center gap-1">
          <Clock3 size={18} />
          <p>{value.readTime}</p>
        </div>

      </div>

      {/* BUTTON */}
      <Button to={`/blog/${value.id}`}>
        Read more
      </Button>

    </div>
  );
};

export default FeaturedBlogCard;