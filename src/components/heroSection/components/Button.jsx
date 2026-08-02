import { ArrowRight } from "lucide-react";
import React from "react";

function Button() {
  return (
    <button className="rounded-[80px] py-4 px-1 bg-[#2D2F33]">
      <div className="px-6 flex gap-[10px]">
        <p className="text-white">Dịch vụ tư vấn</p>
        <p>
          <ArrowRight color="white" />
        </p>
      </div>
    </button>
  );
}

export default Button;
