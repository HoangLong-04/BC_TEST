import React from "react";

function Title() {
  return (
    <div className="flex flex-col items-center gap-6">
      <p className="uppercase bg-[#BFFB4F] px-4 py-1 text-[10px] tracking-[0.26em] text-[#2D2F33] rounded-full font-semibold">
        long subtitle
      </p>
      <p className="text-[#2D2F33] font-bold text-[56px] leading-[1.05] sm:text-[64px]">
        Everything You Need
      </p>
    </div>
  );
}

export default Title;
