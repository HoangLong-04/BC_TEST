import Logo from "../../megaMenu/components/Logo";
import Button from "./Button";
import banner from "../../../assets/mobile_banner.png";

function HeroBanner() {
  return (
    <div className="overflow-hidden rounded-3xl bg-[url('assets/banner.png')] bg-cover bg-center">
      {/* Image - chỉ hiện trên mobile */}
      <img
        className="block h-auto w-full object-cover md:hidden"
        src={banner}
        alt=""
      />

      {/* Content */}
      <div className="flex flex-col gap-6 bg-[#FAFAF5] px-5 py-8 sm:px-8 sm:py-10 md:bg-transparent md:px-[86px] md:py-20">
        <div className="w-full md:w-[824px]">
          <div className="w-fit rounded-[80px] bg-white/50 py-2 pl-2 pr-3">
            <Logo width={81} height={28} />
          </div>

          <p className="font-Manrope text-4xl font-bold text-[#2D2F33] sm:text-5xl md:text-[56px]">
            Quản lý dễ dàng,
            <br />
            bán hàng hiệu quả
          </p>
        </div>

        <p className="font-Manrope font-light text-[#2D2F33] max-w-full md:max-w-[55%]">
          Chào mừng bạn đến với Xứ sở thần tiên. Lorem ipsum dolor sit amet,
          consectetur adipiscing elit, sed do eiusmod tempor incididunt ut
          labore et dolore magna aliqua.
        </p>

        <div>
          <Button />
        </div>
      </div>
    </div>
  );
}

export default HeroBanner;
