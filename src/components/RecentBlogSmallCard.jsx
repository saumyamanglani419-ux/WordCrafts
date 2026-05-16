import { CalendarDays, Clock3 } from "lucide-react";
import React from "react";
import Button from "./Button";
import { Link } from "react-router-dom";

const RecentBlogSmallCard = ({ value }) => {
  return (
    <div className="w-full flex flex-col sm:flex-row justify-between gap-5 py-3">

      {/* IMAGE */}
      <Link
        to={`/blog/${value.id}`}
        className="w-full sm:w-55 relative rounded-2xl overflow-hidden h-[220px] sm:h-auto shrink-0"
      >
        <img
          className="w-full h-full rounded-2xl object-cover hover:scale-110 transition-transform duration-500"
          src={value.image}
          alt=""
        />

        {/* CATEGORY */}
        <span className="absolute top-3 left-3 text-[12px] sm:text-sm bg-white px-2 py-1 rounded-lg font-medium">
          {value.category}
        </span>

      </Link>

      {/* CONTENT */}
      <div className="w-full sm:w-100 flex flex-col justify-between gap-5">

        {/* TITLE */}
        <Link to={`/blog/${value.id}`}>
          <h1 className="text-xl sm:text-2xl font-semibold leading-tight hover:text-gray-700 transition">
            {value.title}
          </h1>
        </Link>

        {/* DATE & TIME */}
        <div className="flex flex-wrap items-center gap-4 sm:gap-6 text-[13px] sm:text-sm font-medium text-gray-700">

          <div className="flex items-center gap-1">
            <CalendarDays
              size={16}
              className="sm:w-[18px] sm:h-[18px]"
            />
            <p>{value.date}</p>
          </div>

          <div className="flex items-center gap-1">
            <Clock3
              size={16}
              className="sm:w-[18px] sm:h-[18px]"
            />
            <p>{value.readTime}</p>
          </div>

        </div>

        {/* BUTTON */}
        <Button to={`/blog/${value.id}`}>
          Read more
        </Button>

      </div>

    </div>
  );
};

export default RecentBlogSmallCard;