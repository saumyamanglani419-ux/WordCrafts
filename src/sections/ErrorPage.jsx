import React from "react";
import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import Heading from "../components/Heading";
import Paragraph from "../components/Paragraph";

const ErrorPage = () => {
  return (
    <div className="w-full min-h-screen bg-gray-100 flex items-center justify-center px-5 sm:px-8 md:px-16 lg:px-24 xl:px-40 py-10">

      {/* CONTENT */}
      <div className="flex flex-col items-center justify-center text-center">

        {/* 404 TEXT */}
        <h1
          className="
            text-[90px]
            sm:text-[140px]
            md:text-[200px]
            lg:text-[300px]
            font-bold
            leading-none
            tracking-tight
            text-black
          "
        >
          404
        </h1>

        {/* HEADING */}
        <Heading className="text-center">
          Oops... Something went wrong.
        </Heading>

        {/* DESCRIPTION */}
        <Paragraph className="text-[14px] sm:text-[16px] mt-4 text-center">
          We can’t find the page you’re looking for.
        </Paragraph>

        {/* BUTTON */}
        <Link to="/">

          <button
            className="
              mt-8 sm:mt-10
              bg-[#12000a]
              text-white
              px-6 sm:px-8
              py-3 sm:py-4
              rounded-2xl
              flex
              items-center
              gap-2
              text-[14px]
              sm:text-[16px]
              font-medium
              hover:opacity-90
              transition
            "
          >
            Return Home

            <ArrowRight
              size={16}
              className="sm:w-[18px] sm:h-[18px]"
            />

          </button>

        </Link>

      </div>

    </div>
  );
};

export default ErrorPage;