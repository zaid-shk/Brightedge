import React from "react";
import Sidebar from "./components/Sidebar";
import Hero from "./components/Hero";
import About from "./components/About";

const App = () => {
  return (
    <div className="grid grid-cols-[6vw_94vw]">
      <Sidebar />
      <div className="">
        <Hero />
        <About/>
      </div>
    </div>
  );
};

export default App;
