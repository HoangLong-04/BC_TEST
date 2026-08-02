import Logo from "../../megaMenu/components/Logo";
import Button from "./Button";

function HeroBanner() {
  return (
    <div
      className="
        min-h-[700px]
        rounded-3xl
        bg-[url('assets/banner.png')]
        bg-cover
        bg-[position:65%_top]
        px-6
        py-10

        sm:px-10

        md:min-h-[500px]
        md:bg-center
        md:px-[86px]
        md:py-20
      "
    >
      <div className="flex h-full flex-col gap-6 items-end justify-end">
        {/* Logo + Title */}
        <div className="w-full md:w-[824px]">
          <div className="w-fit rounded-[80px] bg-white/50 py-2 pl-2 pr-3">
            <Logo />
          </div>

          <p className="mt-4 text-4xl font-extrabold leading-tight sm:text-5xl md:text-[56px]">
            Quản lý dễ dàng, bán hàng hiệu quả
          </p>
        </div>

        {/* Description */}
        <div className="max-w-[600px] text-sm leading-6 md:text-base">
          Chào mừng bạn đến với Xứ sở thần tiên. Lorem ipsum dolor sit amet,
          consectetur adipiscing elit, sed do eiusmod tempor incididunt ut
          labore et dolore magna aliqua.
        </div>

        {/* Button */}
        <div>
          <Button />
        </div>
      </div>
    </div>
  );
}

export default HeroBanner;
