import React from "react";
import Lefthero from "./lefthero";
import Righthero from "./righthero";

const Herosection = (props) => {
   return (
      <div className="flex h-[90vh] w-full px-[80px] gap-8 ">
         <div className=" basis-[35%]  ">
            <Lefthero />
         </div>
         <div className=" basis-[65%]  flex flex-nowrap gap-[20px] py-[30px]  ">
            <Righthero users={props.users} />
         </div>
      </div>
   );
};

export default Herosection;
