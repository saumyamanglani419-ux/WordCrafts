import React from "react";
import Paragraph from "./Paragraph";

const Container = (props) => {
  return (
    <div className="flex flex-col sm:flex-row gap-4 w-full">

      {/* EMAIL */}
      <div className="w-full sm:w-fit rounded-2xl min-h-[87px] border flex flex-col justify-center px-4 sm:px-5 py-4 border-gray-400">
        
        <Paragraph>
          {props.email}
        </Paragraph>

        <a
          href="mailto:hello@blogiemail.com"
          className="text-[16px] sm:text-[18px] lg:text-[20px] font-medium text-black break-all"
        >
          {props.value1}
        </a>

      </div>

      {/* PHONE */}
      <div className="w-full sm:w-fit rounded-2xl min-h-[87px] border flex flex-col justify-center px-4 sm:px-5 py-4 border-gray-400">

        <Paragraph>
          {props.phone}
        </Paragraph>

        <a
          href="tel:+14622349473"
          className="text-[16px] sm:text-[18px] lg:text-[20px] font-medium text-black"
        >
          {props.value2}
        </a>

      </div>

    </div>
  );
};

export default Container;