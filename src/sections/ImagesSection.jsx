import React from "react";
import Heading from "../components/Heading";
import { ImageData } from "../data/ImagesData";
import Button from "../components/Button";
import Paragraph from "../components/Paragraph";

const ImagesSection = () => {
  return (
    <div className="w-full min-h-screen flex flex-col lg:flex-row justify-between items-center gap-12 lg:gap-0 px-5 sm:px-8 md:px-16 lg:px-24 xl:px-40 py-16 sm:py-20">

      {/* LEFT */}
      <div className="w-full lg:w-[45%] h-full">

        <img
          className="rounded-4xl w-full object-cover"
          src="cardImg18.jpg"
          alt=""
        />

      </div>

      {/* RIGHT */}
      <div className="w-full lg:w-[45%] flex flex-col justify-between h-full gap-8">

        <Heading className="text-[30px] sm:text-[40px] leading-tight">
          About us and why we write for you?
        </Heading>

        {/* SMALL IMAGES */}
        <div className="flex justify-start gap-4 sm:gap-5 flex-wrap">

          {ImageData.map((value, index) => (
            <img
              key={index}
              className="rounded-2xl w-[100px] sm:w-[120px] lg:w-[105px] xl:w-[120px]"
              src={value}
              alt=""
            />
          ))}

        </div>

        <Paragraph className="w-full lg:w-[92%]">
          Where technology meets lifestyle and business insights. Our blog is
          dedicated to delivering the latest trends, informative articles, and
          expert opinions on a diverse range of topics.
        </Paragraph>

        <Button to="/contact">
          Read more
        </Button>

      </div>

    </div>
  );
};

export default ImagesSection;