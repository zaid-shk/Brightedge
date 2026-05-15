import React from "react";
import { Equal } from "lucide-react";
import { IconBrandInstagramFilled, IconBrandLinkedinFilled, IconBrandTwitterFilled } from "@tabler/icons-react";

const Sidebar = () => {
  return (
    <div className="bg-zinc-950 h-screen w-full flex flex-col justify-between items-center py-5">
      <div className="text-black bg-white w-12 h-12 flex items-center justify-center rounded-full">
        <Equal size={30} strokeWidth={1} />
      </div>
      <div className="flex flex-col gap-3">
        <IconBrandLinkedinFilled color="white" size={30} />
        <IconBrandInstagramFilled color="white" size={30}   />
        <IconBrandTwitterFilled  color="white" size={30}   />
      </div>
    </div>
  );
};

export default Sidebar;
