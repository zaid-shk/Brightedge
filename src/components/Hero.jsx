import { IconBrandZapier } from "@tabler/icons-react";
import Item from '../assets/bg.mp4'
import { useEffect, useState } from "react";

const Hero = () => {

  return (
    <>
      <div className="bg-[#FCFCFC] h-screen w-full grid grid-cols-2">
        <div className="relative overflow-visible px-30 flex bg-white justify-center h-full flex-col">
          <div className="flex items-center gap-2 text-3xl font-semibold">
            <IconBrandZapier stroke={2} /> <h3>Keeping Your Brand In</h3>
          </div>
          <div className="">
            <h1 className="text-[15vw] leading-none font-bold relative z-99">MOTION</h1>
          </div>
          <p className="w-120 h-18 text-[16px] font-light whitespace-pre-wrap leading-normal">
            We Shoot. We Design. We Edit. We Grow. A complete creative suite
            providing end-to-end solutions for brands that refuse to be average.
          </p>
        </div>
        <div className="w-full h-full relative">
          <div className="w-full h-[98vh] inverted relative overflow-hidden">
            <video src={Item} autoPlay loop muted playsInline className="absolute inset-0 w-full h-full object-cover"></video>
          </div>
          <p className="absolute z-100 right-1 bottom-10 text-white text-4xl font-semibold text-right tracking-widest uppercase mix-blend-difference">
            CREATIVE THAT <br /> CONVERTS
          </p>
        </div>
      </div>
      {/* Responsive Inverted Clip Path Definition */}
      <svg width="0" height="0" className="absolute">
        <defs>
          <clipPath id="invertedClip" clipPathUnits="objectBoundingBox">
            <path d="M 0.1 0 H 0.9 A 0.1 0.1 0 0 1 1 0.1 V 0.755 A 0.0783 0.0783 0 0 1 0.9216 0.8333 H 0.5783 A 0.0783 0.0783 0 0 0 0.5 0.9116 V 0.9216 A 0.0783 0.0783 0 0 1 0.4216 1 H 0.1 A 0.1 0.1 0 0 1 0 0.9 V 0.1 A 0.1 0.1 0 0 1 0.1 0 Z" />
          </clipPath>
        </defs>
      </svg>
    </>
  );
};

export default Hero;
