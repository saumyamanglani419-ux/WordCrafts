import React from "react";
import Heading from "../../components/Heading";
import Paragraph from "../../components/Paragraph";
import Button from "../../components/Button";

const SGButtons = () => {
  return (
    <div
      id="buttons"
      className="px-4 sm:px-6 lg:px-7 py-8 sm:py-10 flex flex-col gap-4"
    >

      <Heading>
        Buttons
      </Heading>

      <Paragraph>
        The <span className="italic">button</span> tag defines a clickable{" "}
        <span className="italic">button</span>. Inside a{" "}
        <span className="italic">button</span> element you can put text.
      </Paragraph>

      <div className="flex flex-col lg:flex-row gap-8 lg:gap-0">

        {/* LEFT SIDE */}
        <div className="w-full lg:w-1/2 p-4 sm:p-5 flex flex-col gap-8 sm:gap-10">

          <button className="px-6 sm:px-8 w-fit font-semibold rounded-xl py-3 bg-black text-white text-[14px] sm:text-[16px]">
            Get a Quote
          </button>

          <button className="px-6 sm:px-8 w-fit font-semibold rounded-xl py-3 border border-gray-300 text-black hover:bg-black hover:text-white transition-all duration-300 text-[14px] sm:text-[16px]">
            Read more
          </button>

          <div className="bg-black p-4 sm:p-5 rounded-xl">

            <button className="px-6 sm:px-8 w-fit font-semibold rounded-xl bg-white py-3 border border-gray-300 text-black hover:bg-black hover:text-white transition-all duration-300 text-[14px] sm:text-[16px]">
              Get a Quote
            </button>

          </div>

        </div>

        {/* RIGHT SIDE */}
        <div className="w-full lg:w-1/2 p-4 sm:p-5 flex flex-col gap-8 sm:gap-10">

          <Button className="px-6 sm:px-8 py-3 bg-black text-white">
            Get a Quote
          </Button>

          <Button className="px-6 sm:px-8 py-3">
            Read more
          </Button>

          <div className="bg-black p-4 sm:p-5 rounded-xl">

            <Button className="px-6 sm:px-8 py-3 bg-white">
              Get a Quote
            </Button>

          </div>

        </div>

      </div>

    </div>
  );
};

export default SGButtons;