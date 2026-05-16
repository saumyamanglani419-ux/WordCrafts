import React from "react";
import FeaturedCard from "../components/FeaturedCard";
import Heading from "../components/Heading";
import Input from "../components/Input";
import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <div className="w-full min-h-screen bg-black overflow-hidden pt-16 sm:pt-24 lg:pt-30 pb-10">

      {/* UPPER CONTENT */}
      <div className="flex flex-col lg:flex-row items-center justify-between gap-12 lg:gap-0 px-5 sm:px-8 md:px-16 lg:px-10 xl:px-20">

        {/* LEFT CONTENT */}
        <div className="hidden lg:flex w-1/3 h-[500px] items-start justify-start rotate-[-20deg]">
          <FeaturedCard
            image="cardImg4.jpg"
            category="Lifestyle"
            title="How to use animations to enhance user experience"
            date="November 11, 2024"
            time="4 mins"
          />
        </div>

        {/* CENTER CONTENT */}
        <div className="w-full lg:w-1/3 min-h-[400px] flex flex-col justify-between items-center gap-8">

          <Heading className="text-center text-white text-[32px] sm:text-[40px] leading-tight">
            Stay in the know with our weekly newsletter
          </Heading>

          <p className="text-[14px] sm:text-[16px] text-white text-center">
            Regular updates ensure that readers have access to fresh
            perspectives, making Poster a must-read.
          </p>

          <Input />

          <div className="text-white flex justify-center items-center flex-wrap gap-x-6 sm:gap-x-10 gap-y-4 text-[14px] sm:text-[16px] text-center">

            <Link to="/articles">Articles</Link>

            <Link to="/categories">Categories</Link>

            <Link to="/about">About</Link>

            <Link to="/contact">Contact</Link>

            <Link to="/style-guide">Style Guide</Link>

            <Link to="/licenses">Licenses</Link>

            <Link to="/changelog">Changelog</Link>

            <p>©wordcraft. All rights reserved.</p>

          </div>

        </div>

        {/* RIGHT CONTENT */}
        <div className="hidden lg:flex w-1/3 h-[500px] items-start justify-end rotate-[20deg]">
          <FeaturedCard
            image="cardImg8.jpg"
            category="Science"
            title="How to create user-friendly websites that convert"
            date="November 10, 2024"
            time="8 mins"
          />
        </div>

      </div>

      {/* LOWER CONTENT */}
      <div className="w-full flex flex-col lg:flex-row text-white mt-16 lg:mt-0 px-5 sm:px-8 md:px-16 lg:px-0 gap-10 lg:gap-0">

        {/* LEFT */}
        <div className="w-full lg:w-1/4 flex justify-center lg:justify-center items-center lg:items-end order-2 lg:order-1">

          <p className="text-[13px] sm:text-[14px] text-center">
            Designed by{" "}
            <span className="underline">
              <a href="https://webflow.com/templates/designers/maven-flow">
                Mavenflow
              </a>
            </span>
          </p>

        </div>

        {/* CENTER */}
        <Link
          to="/"
          className="w-full lg:w-1/2 flex items-center justify-center order-1 lg:order-2"
        >

          <Heading className="text-[50px] sm:text-[90px] md:text-[120px] lg:text-[170px] text-center break-words">
            wordcraft
          </Heading>

        </Link>

        {/* RIGHT */}
        <div className="w-full lg:w-1/4 flex justify-center lg:justify-center items-center lg:items-end order-3">

          <p className="text-[13px] sm:text-[14px] text-center">
            Powered by{" "}
            <span className="underline">
              <a href="https://webflow.com">
                Webflow
              </a>
            </span>
          </p>

        </div>

      </div>

    </div>
  );
};

export default Footer;