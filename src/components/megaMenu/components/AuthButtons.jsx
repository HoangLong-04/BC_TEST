import { ArrowRight } from "lucide-react";
import React from "react";

function AuthButtons({ mobile = false }) {
  return (
    <div className={mobile ? "flex flex-col gap-3 pt-3 border-t border-gray-200" : "flex gap-4"}>
      <button className="border border-[#2D2F3333] py-3 px-5 rounded-[80px]">
        Đăng nhập
      </button>
      <button className="flex gap-2 justify-center bg-[#BFFB4F] py-3 px-5 rounded-[80px]">
        <p>Sử dụng miễn phí</p>
        <p>
          <ArrowRight />
        </p>
      </button>
    </div>
  );
}

export default AuthButtons;
