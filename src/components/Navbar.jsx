import { useState } from "react";
import {
  X,
  ChevronDown,
  ArrowRight,
  Menu,
} from "lucide-react";

import { Link } from "react-router-dom";

const Navbar = () => {

  // HEADER STATE
  const [showHeader, setShowHeader] = useState(true);

  // DROPDOWN STATE
  const [showDropdown, setShowDropdown] = useState(false);

  // MOBILE MENU
  const [showMenu, setShowMenu] = useState(false);

  return (
    <>
      {/* TOP HEADER */}
      {showHeader && (
        <div className="bg-black text-white text-xs sm:text-sm relative">

          <div className="w-full mx-auto px-4 sm:px-6 py-2 flex items-center justify-center">

            <p className="text-center pr-8 sm:pr-0">
              Get weekly updates with our{" "}
              <span className="underline cursor-pointer">
                Newsletter
              </span>
            </p>

            {/* CLOSE BUTTON */}
            <button
              onClick={() => setShowHeader(false)}
              className="absolute right-4 sm:right-6"
            >
              <X size={18} className="sm:w-[20px] sm:h-[20px]" />
            </button>

          </div>

        </div>
      )}

      {/* MAIN NAVBAR */}
      <nav className="bg-white border-b border-gray-200">

        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4 flex items-center justify-between">

          {/* LOGO */}
          <Link to="/">
            <img
              src={`/logo.svg`}
              alt=""
              className="w-[110px] sm:w-[130px]"
            />
          </Link>

          {/* DESKTOP NAV */}
          <ul className="hidden lg:flex items-center gap-10 xl:gap-12 text-sm text-black relative">

            <Link
              to="/articles"
              className="cursor-pointer hover:text-gray-600 transition-all duration-300"
            >
              Articles
            </Link>

            <Link
              to="/categories"
              className="cursor-pointer hover:text-gray-600 transition-all duration-300"
            >
              Categories
            </Link>

            <Link
              to="/about"
              className="cursor-pointer hover:text-gray-600 transition-all duration-300"
            >
              About
            </Link>

            {/* DROPDOWN */}
            <li className="relative">

              <button
                onClick={() => setShowDropdown(!showDropdown)}
                className="flex items-center gap-1 cursor-pointer hover:text-gray-600 transition-all duration-300"
              >
                Pages
                <ChevronDown size={18} />
              </button>

              {/* DROPDOWN MENU */}
              {showDropdown && (
                <div className="absolute top-12 left-0 w-64 bg-white shadow-xl rounded-2xl p-6 space-y-5 z-50">

                  <Link
                    to="/blog/1"
                    className="block cursor-pointer hover:text-gray-500"
                  >
                    Blog Single
                  </Link>

                  <Link
                    to="/style-guide"
                    className="block cursor-pointer hover:text-gray-500"
                  >
                    Style Guide
                  </Link>

                  <Link
                    to="/licenses"
                    className="block cursor-pointer hover:text-gray-500"
                  >
                    Licenses
                  </Link>

                  <Link
                    to="/changelog"
                    className="block cursor-pointer hover:text-gray-500"
                  >
                    Changelog
                  </Link>

                  <Link
                    to="*"
                    className="block cursor-pointer hover:text-gray-500"
                  >
                    404 Page
                  </Link>

                  <Link
                    to="/passwordprotected"
                    className="block cursor-pointer hover:text-gray-500"
                  >
                    Password Protected
                  </Link>

                </div>
              )}

            </li>

          </ul>

          {/* RIGHT SECTION */}
          <div className="flex items-center gap-4">

            {/* CONTACT BUTTON */}
            <Link
              to="/contact"
              className="hidden sm:flex bg-[#12000a] text-white py-3 px-4 rounded-xl items-center gap-2 text-sm font-semibold hover:opacity-90 transition-all duration-300"
            >
              Contact
              <ArrowRight size={15} />
            </Link>

            {/* MOBILE MENU BUTTON */}
            <button
              onClick={() => setShowMenu(!showMenu)}
              className="lg:hidden"
            >
              {showMenu ? (
                <X size={26} />
              ) : (
                <Menu size={26} />
              )}
            </button>

          </div>

        </div>

        {/* MOBILE MENU */}
        {showMenu && (
          <div className="lg:hidden border-t border-gray-200 px-6 py-6 flex flex-col gap-5 text-sm font-medium">

            <Link to="/articles">
              Articles
            </Link>

            <Link to="/categories">
              Categories
            </Link>

            <Link to="/about">
              About
            </Link>

            <Link to="/blog/1">
              Blog Single
            </Link>

            <Link to="/style-guide">
              Style Guide
            </Link>

            <Link to="/licenses">
              Licenses
            </Link>

            <Link to="/changelog">
              Changelog
            </Link>

            <Link to="/passwordprotected">
              Password Protected
            </Link>

            <Link
              to="/contact"
              className="bg-[#12000a] text-white py-3 px-4 rounded-xl flex items-center justify-center gap-2 text-sm font-semibold"
            >
              Contact
              <ArrowRight size={15} />
            </Link>

          </div>
        )}

      </nav>
    </>
  );
};

export default Navbar;