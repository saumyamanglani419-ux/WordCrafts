import { ArrowRight } from "lucide-react";
import React from "react";
import { Link } from "react-router-dom";

const Button = ({
  children,
  className = "",
  to = "/",
}) => {
  return (
    <Link
      to={to}
      className={`group w-fit border border-gray-200 rounded-xl px-3 sm:px-4 py-2 sm:py-3 flex items-center gap-1 sm:gap-2 text-[14px] sm:text-[15px] lg:text-[16px] font-semibold text-black transition-all duration-300 hover:bg-black hover:text-white ${className}`}
    >
      {children}

      <ArrowRight
        size={16}
        className="sm:w-[18px] sm:h-[18px] lg:w-[20px] lg:h-[20px]"
      />
    </Link>
  );
};

export default Button;