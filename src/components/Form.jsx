import { Mail, MessageSquareMore, User } from "lucide-react";
import React from "react";
import Button from "./Button";

const Form = () => {
  return (
    <div className="w-full">
      
      <form className="flex flex-col gap-8 sm:gap-10 lg:gap-12">

        {/* FULL NAME */}
        <div className="flex flex-col gap-4 sm:gap-5">

          <div className="flex items-center gap-3">
            <User size={18} className="sm:w-[20px] sm:h-[20px]" />

            <label className="text-[13px] sm:text-[14px] font-medium text-black">
              Full Name
            </label>
          </div>

          <input
            type="text"
            placeholder="Enter your name"
            className="border-b border-gray-300 bg-transparent pb-4 sm:pb-5 text-[13px] sm:text-[14px] outline-none placeholder:text-gray-400 focus:border-black transition-all duration-300"
          />

        </div>

        {/* EMAIL */}
        <div className="flex flex-col gap-4 sm:gap-5">

          <div className="flex items-center gap-3">
            <Mail size={18} className="sm:w-[20px] sm:h-[20px]" />

            <label className="text-[13px] sm:text-[14px] font-medium text-black">
              Email Address
            </label>
          </div>

          <input
            type="email"
            placeholder="Enter your email address"
            className="border-b border-gray-300 bg-transparent pb-4 sm:pb-5 text-[13px] sm:text-[14px] outline-none placeholder:text-gray-400 focus:border-black transition-all duration-300"
          />

        </div>

        {/* MESSAGE */}
        <div className="flex flex-col gap-4 sm:gap-5">

          <div className="flex items-center gap-3">
            <MessageSquareMore
              size={18}
              className="sm:w-[20px] sm:h-[20px]"
            />

            <label className="text-[13px] sm:text-[14px] font-medium text-black">
              Message
            </label>
          </div>

          <textarea
            placeholder="Write your message"
            rows={5}
            className="border-b border-gray-300 bg-transparent text-[13px] sm:text-[14px] outline-none resize-none placeholder:text-gray-400 focus:border-black transition-all duration-300"
          />

        </div>

        {/* BUTTON */}
        <Button className="bg-black text-white py-3 px-5">
          Send Message
        </Button>

      </form>

    </div>
  );
};

export default Form;