import React, { useState } from "react";

const Sidebar = () => {

  const [active, setActive] = useState(null);

  return (
    <div className="w-full lg:w-[260px] lg:sticky top-10 h-fit p-4 sm:p-5 flex flex-row lg:flex-col gap-3 lg:gap-4 overflow-x-auto lg:overflow-visible scrollbar-hide">

      {/* COLORS */}
      <a
        href="#colors"
        onClick={() => setActive("colors")}
        className={`px-4 py-3 rounded-xl font-semibold whitespace-nowrap transition-all duration-300

          ${
            active === "colors"
              ? "bg-black text-white"
              : "text-black hover:bg-gray-100"
          }
        `}
      >
        Colors
      </a>

      {/* FONTS */}
      <a
        href="#fonts"
        onClick={() => setActive("fonts")}
        className={`px-4 py-3 rounded-xl font-semibold whitespace-nowrap transition-all duration-300

          ${
            active === "fonts"
              ? "bg-black text-white"
              : "text-black hover:bg-gray-100"
          }
        `}
      >
        Fonts
      </a>

      {/* RICH TEXT */}
      <a
        href="#richtext"
        onClick={() => setActive("richtext")}
        className={`px-4 py-3 rounded-xl font-semibold whitespace-nowrap transition-all duration-300

          ${
            active === "richtext"
              ? "bg-black text-white"
              : "text-black hover:bg-gray-100"
          }
        `}
      >
        Rich Text
      </a>

      {/* BUTTONS */}
      <a
        href="#buttons"
        onClick={() => setActive("buttons")}
        className={`px-4 py-3 rounded-xl font-semibold whitespace-nowrap transition-all duration-300

          ${
            active === "buttons"
              ? "bg-black text-white"
              : "text-black hover:bg-gray-100"
          }
        `}
      >
        Buttons
      </a>

    </div>
  );
};

export default Sidebar;