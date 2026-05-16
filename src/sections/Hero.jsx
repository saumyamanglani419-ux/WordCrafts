import React from "react";
import FeaturedCard from "../components/FeaturedCard";
import LandingPage from "../components/LandingPage";

const Hero = () => {
  return (
    <LandingPage
      title="Global Stories & Articles"
      description="A place to read, write, and deepen your understanding"

      card={
        <div className="w-full flex justify-center lg:justify-end">
          <FeaturedCard
            image="cardImg1.jpg"
            category="Entertainment"
            title="Ensuring a seamless user experience on all devices"
            date="November 11, 2024"
            time="6 mins"
          />
        </div>
      }
    />
  );
};

export default Hero;