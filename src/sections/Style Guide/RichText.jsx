import React from "react";
import Heading from "../../components/Heading";
import Paragraph from "../../components/Paragraph";

const RichText = () => {
  return (
    <div
      id="richtext"
      className="px-4 sm:px-6 lg:px-7 flex flex-col gap-4 py-8 sm:py-10"
    >

      <Heading>
        Rich Text
      </Heading>

      <Paragraph className="mb-6 sm:mb-10">
        A rich text element (RTE) is the perfect element for creating long-form
        content for blog posts, about pages, biographies — you name it. Instead
        of adding individual heading, paragraph, list, or image elements, you
        can double click into a rich text element to create these different
        content elements directly.
      </Paragraph>

      <div className="bg-gray-100 p-4 sm:p-6 rounded-xl flex flex-col gap-6 overflow-hidden">

        <h1 className="text-[34px] sm:text-[48px] font-semibold break-words">
          Heading 1
        </h1>

        <h1 className="text-[28px] sm:text-[32px] font-semibold break-words">
          Heading 2
        </h1>

        <h1 className="text-[24px] sm:text-[26px] font-semibold break-words">
          Heading 3
        </h1>

        <h1 className="text-[22px] sm:text-[24px] font-semibold break-words">
          Heading 4
        </h1>

        <h1 className="text-[20px] sm:text-[22px] font-semibold break-words">
          Heading 5
        </h1>

        <h1 className="text-[18px] sm:text-[20px] font-semibold break-words">
          Heading 6
        </h1>

        <Paragraph>
          Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
          eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad
          minim veniam, quis nostrud exercitation ullamco laboris nisi ut
          aliquip ex ea commodo consequat. Duis aute irure dolor in
          reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla
          pariatur.
        </Paragraph>

        <img
          className="rounded-4xl w-full object-cover"
          src="richtext.jpg"
          alt=""
        />

        <p className="text-[13px] sm:text-[14px] text-center">
          Rent quite and working live initial copy on.
        </p>

        <div className="bg-gray-200 rounded-2xl">

          <h1 className="text-[18px] sm:text-[20px] p-4 sm:p-5 font-medium">
            Block quote
          </h1>

        </div>

        <Paragraph>
          Ordered list
        </Paragraph>

        <ol className="list-decimal pl-6 sm:pl-8 flex flex-col font-medium gap-3 sm:gap-4 text-[14px] sm:text-[16px]">

          <li>Item 1</li>

          <li>Item 2</li>

          <li>Item 3</li>

        </ol>

        <Paragraph>
          Unordered list
        </Paragraph>

        <ol className="list-disc pl-6 sm:pl-8 flex flex-col font-medium gap-3 sm:gap-4 text-[14px] sm:text-[16px]">

          <li>Item 1</li>

          <li>Item 2</li>

          <li>Item 3</li>

        </ol>

        <a
          className="underline break-words text-[14px] sm:text-[16px]"
          href="https://help.webflow.com/hc/en-us/articles/33961272940051-Add-and-nest-text-links-in-Webflow"
        >
          Text link
        </a>

        <p className="font-bold text-[14px] sm:text-[16px]">
          Bold text
        </p>

        <p className="italic text-[14px] sm:text-[16px]">
          Emphasis
        </p>

        <p className="text-[14px] sm:text-[16px]">
          <sup>Superscript</sup>
        </p>

        <p className="text-[14px] sm:text-[16px]">
          <sub>Subscript</sub>
        </p>

      </div>

    </div>
  );
};

export default RichText;