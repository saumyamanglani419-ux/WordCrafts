import React from "react";

const StyleGuideCard = ({ children }) => {
  return (
    <div className="w-full bg-[#F5F5F5] rounded-[14px] px-4 sm:px-6 lg:px-8 py-4 sm:py-5">
      {children}
    </div>
  );
};

export default StyleGuideCard;