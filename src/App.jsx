import React from "react";
import Navbar from "./navbar";
import Herosection from "./herosection";

const App = () => {
   const users = [
      {
         img: "https://plus.unsplash.com/premium_photo-1661769159995-f3af0089875f?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OXx8d29ya2luZ3xlbnwwfHwwfHx8MA%3D%3D",
         intro: "",
         tag: "Satisfied",
         btnColor: "bg-black text-white",
      },
      {
         img: "https://images.unsplash.com/photo-1498758536662-35b82cd15e29?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTl8fHdvcmtpbmd8ZW58MHx8MHx8fDA%3D",
         intro: "",
         tag: "Satisfied",
         btnColor: "bg-sky-600 text-white",
      },
      {
         img: "https://images.unsplash.com/photo-1543269664-56d93c1b41a6?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
         intro: "",
         tag: "Satisfied",
         btnColor: "bg-[#59260B] text-white",
      },
   ];

   return (
      <div>
         <Navbar />
         <Herosection users={users} />
      </div>
   );
};

export default App;
