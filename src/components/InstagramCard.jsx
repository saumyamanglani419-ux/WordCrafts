import { FaInstagram } from "react-icons/fa6";

const InstagramCard = ({ item }) => {
  return (
    <a
      href="https://instagram.com"
      className="group relative w-[160px] h-[160px] sm:w-[190px] sm:h-[190px] lg:w-[230px] lg:h-[230px] rounded-3xl overflow-hidden shrink-0 cursor-pointer"
    >

      {/* IMAGE */}
      <img
        src={`/${item.image}`}
        alt=""
        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
      />

      {/* HOVER OVERLAY */}
      <div className="absolute inset-0 bg-black/40 opacity-0 transition-all duration-500 group-hover:opacity-100 flex items-center justify-center">

        {/* INSTAGRAM ICON */}
        <div className="bg-white/20 backdrop-blur-md p-3 sm:p-4 rounded-full">

          <FaInstagram
            size={28}
            className="sm:w-[34px] sm:h-[34px] lg:w-[40px] lg:h-[40px]"
            color="white"
          />

        </div>

      </div>
    </a>
  );
};

export default InstagramCard;