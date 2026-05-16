import React from "react";
import Heading from "../components/Heading";
import Paragraph from "../components/Paragraph";
import { licensesData } from "../data/LicenseContentData";

const LicenseContent = () => {
  return (
    <div className="min-h-screen flex flex-col gap-6 w-full mt-16 sm:mt-24 lg:mt-30 px-5 sm:px-8 md:px-16 lg:px-24 xl:px-40 py-6 sm:py-10">

      {/* PHOTOGRAPHY */}
      <Heading>
        Photography
      </Heading>

      <Paragraph className="w-full mb-6 text-[16px] sm:text-[18px] lg:text-[20px] leading-8">
        All images used in the Nexan Webflow Template are licensed for free
        personal and commercial use. If you'd like to use any specific image,
        you can check the licenses and download the images for free on Unsplash,
        Pexels, Freepik, Craftwork and Burst.
      </Paragraph>

      {/* MAPPING */}
      {licensesData.map((item) => (
        <div
          key={item.id}
          className="mb-10"
        >

          {/* TITLE */}
          <Heading className="mb-5 sm:mb-6 break-words">
            {item.title}
          </Heading>

          {/* LINKS */}
          <div className="flex flex-wrap gap-2">

            {item.links.map((link, index) => (
              <a
                href={link.url}
                key={index}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[15px] sm:text-[18px] lg:text-[20px] underline text-gray-700 hover:text-black break-words"
              >
                {link.name}
                {index !== item.links.length - 1 && ","}
              </a>
            ))}

          </div>

        </div>
      ))}

      {/* TYPOGRAPHY */}
      <Heading>
        Typography
      </Heading>

      <Paragraph className="w-full mb-6 text-[16px] sm:text-[18px] lg:text-[20px] leading-8">

        The fonts family used in this template Inter , Poppins open source fonts
        from{" "}

        <a
          href="https://fonts.google.com/"
          className="font-semibold text-black hover:font-bold break-words"
        >
          Google Fonts
        </a>

        . You can see the source licenses at the links below:{" "}

        <a
          className="text-black font-semibold hover:font-bold break-words"
          href="https://fonts.google.com/specimen/Inter/about"
        >
          Inter
        </a>{" "}
        ,{" "}

        <a
          className="text-black font-semibold hover:font-bold break-words"
          href="https://fonts.google.com/specimen/Poppins?query=po"
        >
          Poppins
        </a>

      </Paragraph>

    </div>
  );
};

export default LicenseContent;