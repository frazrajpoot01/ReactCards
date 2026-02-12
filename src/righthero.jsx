import React from "react";
import Rightcard from "./rightcard";

const Righthero = ({ users }) => {
   return (
      <div className="flex gap-5">
         {users.map((user, index) => (
            <Rightcard
               key={index}
               img={user.img}
               tag={user.tag}
               number={index + 1}
               btnColor={user.btnColor}
            />
         ))}
      </div>
   );
};

export default Righthero;
