import React from "react";
import Heading from "../components/Heading";
import Paragraph from "../components/Paragraph";
import Container from "../components/Container";
import Form from "../components/Form";

const GetInTouch = () => {
  return (
    <div className="w-full min-h-screen flex flex-col lg:flex-row justify-between gap-14 lg:gap-10 px-5 sm:px-8 md:px-16 lg:px-24 xl:px-40 mt-16 sm:mt-24 lg:mt-40 py-10">

      {/* LEFT CONTENT */}
      <div className="w-full lg:w-1/2 h-full flex flex-col gap-6">

        <Heading>
          Get in touch
        </Heading>

        <Paragraph className="text-[14px] sm:text-[16px] leading-7">
          Use the form below to send us a message, and we’ll
          get back to you as soon as we can.
        </Paragraph>

        <div className="flex flex-col gap-5">
          <Container
            email="Email"
            value1="hello@blogiemail.com"
            phone="Phone"
            value2="+1 46223 49473"
          />
        </div>

      </div>

      {/* RIGHT CONTENT */}
      <div className="w-full lg:w-1/2 h-full lg:px-10 xl:px-20">
        <Form />
      </div>

    </div>
  );
};

export default GetInTouch;