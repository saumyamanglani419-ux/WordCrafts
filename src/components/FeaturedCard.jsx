import { CalendarDays, Clock3, ArrowRight } from "lucide-react";
import Button from "./Button";

const FeaturedCard = ({
  image,
  category,
  title,
  date,
  time,
}) => {
  return (
    <div className="bg-white p-3 sm:p-4 rounded-3xl w-full max-w-[340px] sm:max-w-[360px] h-auto flex flex-col gap-4">

      {/* IMAGE SECTION */}
      <div className="relative">

        <img
          src={`/${image}`}
          alt="card-image"
          className="w-full h-[220px] sm:h-auto object-cover rounded-3xl"
        />

        {/* CATEGORY */}
        <button className="absolute top-4 left-4 text-[11px] sm:text-xs bg-white px-2 sm:px-3 py-2 rounded-lg font-medium">
          {category}
        </button>

      </div>

      {/* CONTENT */}
      <div className="flex flex-col gap-3">

        {/* TITLE */}
        <h2 className="text-[15px] sm:text-md font-semibold leading-tight">
          {title}
        </h2>

        {/* DATE AND TIME */}
        <div className="flex flex-wrap items-center gap-4 sm:gap-6 text-[11px] sm:text-xs text-gray-700">

          <div className="flex items-center gap-1">
            <CalendarDays
              size={14}
              className="sm:w-[15px] sm:h-[15px]"
            />
            <p>{date}</p>
          </div>

          <div className="flex items-center gap-1">
            <Clock3
              size={14}
              className="sm:w-[15px] sm:h-[15px]"
            />
            <p>{time}</p>
          </div>

        </div>

        {/* BUTTON */}
        <button className="bg-black text-white px-3 sm:px-4 py-3 text-[11px] sm:text-xs font-medium rounded-xl flex items-center gap-2 w-fit">
          Read more

          <ArrowRight
            size={14}
            className="sm:w-[15px] sm:h-[15px]"
          />
        </button>

      </div>
    </div>
  );
};

export default FeaturedCard;