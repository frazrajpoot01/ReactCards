import React from "react";

const Navbar = () => {
   return (
      <div className="flex justify-between px-[45px] py-[20px]">
         <button className="uppercase bg-black text-white px-[20px] py-[8px] rounded-full text-sm">
            target audience
         </button>
         <button className="uppercase bg-gray-300 px-[20px] py-[8px] rounded-full text-xs">
            digital banking platform
         </button>
      </div>
   );
};

export default Navbar;
