import React from "react";

const Rightcard = (props) => {
   return (
      <div className="relative w-[270px] h-full rounded-4xl overflow-hidden">
         {/* Background Image */}
         <img className="w-full h-full object-cover" src={props.img} alt="" />

         {/* Content on top of image */}
         <div className="absolute inset-0 p-4 flex flex-col justify-between text-white">
            {/* Top content */}
            <div>
               <h1 className="text-3xl font-bold">{props.number}</h1>
               <p className="text-sm mt-2 pt-[330px]">
                  Lorem ipsum dolor sit amet consectetur, adipisicing elit.
                  Laborum a dolore nihil quidem, id facilis.
               </p>
            </div>

            {/* Bottom buttons/icons */}
            <div className="flex items-center justify-between">
               <button
                  className={`px-3 py-1 rounded-lg text-sm font-medium ${props.btnColor}`}
               >
                  {props.tag}
               </button>
               <i className="ri-arrow-right-line text-2xl"></i>
            </div>
         </div>
      </div>
   );
};

export default Rightcard;
