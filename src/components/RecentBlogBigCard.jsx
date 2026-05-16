import { CalendarDays, Clock3, User } from "lucide-react";
import React from "react";
import { Link } from "react-router-dom";
import Button from "./Button";

const RecentBlogBigCard = ({ value }) => {
  return (
    <div className="w-full max-w-[520px] lg:max-w-[650px] rounded-4xl flex flex-col gap-4">

      {/* IMAGE */}
      <Link
        to={`/blog/${value.id}`}
        className="rounded-4xl relative w-full overflow-hidden block"
      >
        <img
          className="w-full h-[260px] sm:h-[350px] md:h-[420px] lg:h-auto object-cover rounded-4xl hover:scale-110 transition-transform duration-500"
          src={value.image}
          alt=""
        />

        {/* CATEGORY */}
        <span className="absolute top-4 sm:top-6 left-4 sm:left-6 text-[12px] sm:text-sm bg-white px-3 sm:px-4 py-2 rounded-lg font-medium">
          {value.category}
        </span>

      </Link>

      {/* TITLE */}
      <Link to={`/blog/${value.id}`}>
        <h2 className="text-2xl sm:text-3xl lg:text-4xl font-semibold leading-tight hover:text-gray-700 transition">
          {value.title}
        </h2>
      </Link>

      {/* DATE & TIME */}
      <div className="flex flex-wrap items-center gap-4 sm:gap-6 text-[13px] sm:text-[15px] text-gray-800">

        <div className="flex items-center gap-1">
          <User
            size={16}
            className="sm:w-[18px] sm:h-[18px]"
          />
          <p>Courtney Henry</p>
        </div>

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
  );
};

export default RecentBlogBigCard;