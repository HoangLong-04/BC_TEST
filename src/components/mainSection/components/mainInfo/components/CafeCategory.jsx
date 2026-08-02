import { useState } from "react";
import { ChevronDown } from "lucide-react";

const categories = [
  "Quán cà phê",
  "Quán ăn / nhà hàng",
  "Quán bar / lounge / pub",
  "Quán ăn di động",
  "Tiệm trà sữa",
  "Tiệm bánh",
];

const categoryData = {
  "Quán cà phê": {
    description:
      "Qtable POS giúp order nhanh, chọn size/topping, in phiếu bar và quản lý mang đi/gọi lại hiệu quả.",
  },
  "Quán ăn / nhà hàng": {
    description:
      "Quản lý order, bàn ăn, món ăn và thanh toán nhanh chóng, chính xác.",
  },
  "Quán bar / lounge / pub": {
    description:
      "Tối ưu quy trình order và quản lý doanh thu cho mô hình bar, lounge và pub.",
  },
  "Quán ăn di động": {
    description:
      "Giải pháp POS nhỏ gọn, linh hoạt cho mô hình kinh doanh lưu động.",
  },
  "Tiệm trà sữa": {
    description:
      "Quản lý order size, topping và combo nhanh chóng, hạn chế sai sót.",
  },
  "Tiệm bánh": {
    description:
      "Quản lý sản phẩm, đơn hàng và doanh thu hiệu quả cho tiệm bánh.",
  },
};

function CafeCategory() {
  const [activeCategory, setActiveCategory] = useState("Quán cà phê");
  const [isOpen, setIsOpen] = useState(false);

  const currentData = categoryData[activeCategory];

  return (
    <section className="px-3 py-4 sm:px-6 lg:px-0">
      <div className="relative overflow-hidden rounded-[40px] bg-[#f5f6ed] px-5 py-8 sm:px-8 sm:py-10 lg:px-12 lg:py-14">
        <div className="pointer-events-none absolute inset-0 opacity-40">
          <div className="absolute -left-24 -top-24 h-[500px] w-[500px] rotate-45 border border-[#d9dccd]" />
          <div className="absolute -right-24 bottom-[-220px] h-[600px] w-[600px] rotate-45 border border-[#d9dccd]" />
        </div>

        <div className="relative z-10">
          <div className="hidden min-h-[380px] grid-cols-[320px_1fr] gap-10 md:grid lg:grid-cols-[340px_1fr]">
            <div className="flex flex-col justify-between rounded-[28px] p-7">
              <div className="mt-6 space-y-4 border-l border-[#2D2F331A]">
                {categories.map((category) => (
                  <button
                    key={category}
                    onClick={() => setActiveCategory(category)}
                    className={`w-full text-left text-sm transition duration-200 ${
                      activeCategory === category
                        ? "font-semibold text-[#292b30]"
                        : "text-[#34352f] hover:text-[#2D2F33]"
                    }`}
                  >
                    {activeCategory === category ? (
                      <div className="border-l-2 pl-5 border-[#d7d9cf] my-5">
                        <h2 className="text-3xl font-semibold text-[#292b30]">
                          {activeCategory}
                        </h2>
                        <p className="mt-3 max-w-[280px] text-sm leading-6 text-[#65675f]">
                          {currentData.description}
                        </p>
                      </div>
                    ) : (
                      category
                    )}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex min-w-0 items-center justify-center">
              {" "}
              <div className="aspect-square w-full max-w-[600px] rounded-[28px] bg-white shadow-[0_25px_80px_rgba(0,0,0,0.08)]" />{" "}
            </div>
          </div>

          <div className="md:hidden">
            <div className="relative mb-6">
              <button
                onClick={() => setIsOpen(!isOpen)}
                className="flex w-full items-center justify-between rounded-full bg-white px-4 py-3 text-sm font-semibold text-[#41423e] shadow-sm"
              >
                <span>{activeCategory}</span>
                <ChevronDown
                  size={18}
                  className={`transition-transform ${isOpen ? "rotate-180" : ""}`}
                />
              </button>

              {isOpen && (
                <div className="absolute left-0 right-0 top-[calc(100%+10px)] z-30 overflow-hidden rounded-[20px] bg-white p-2 shadow-lg">
                  {categories.map((category) => (
                    <button
                      key={category}
                      onClick={() => {
                        setActiveCategory(category);
                        setIsOpen(false);
                      }}
                      className={`w-full rounded-[14px] px-4 py-3 text-left text-sm transition ${
                        activeCategory === category
                          ? "bg-[#f1f2eb] font-semibold"
                          : "hover:bg-[#f7f7f3]"
                      }`}
                    >
                      {category}
                    </button>
                  ))}
                </div>
              )}
            </div>

            <div className="rounded-[28px]  p-6">
              <div className="border-l-2 border-[#d7d9cf] pl-5">
                <h2 className="text-2xl font-semibold text-[#292b30]">
                  {activeCategory}
                </h2>
                <p className="mt-3 text-sm leading-6 text-[#65675f]">
                  {currentData.description}
                </p>
              </div>

              {/* <div className="mt-6 space-y-3 pl-5">
                {categories.map((category) => (
                  <button
                    key={category}
                    onClick={() => setActiveCategory(category)}
                    className={`w-full text-left text-sm transition ${
                      activeCategory === category
                        ? "font-semibold text-[#292b30]"
                        : "text-[#34352f] hover:text-[#2D2F33]"
                    }`}
                  >
                    {category}
                  </button>
                ))}
              </div> */}

              <div className="mt-8 h-[220px] w-full rounded-[22px] bg-white shadow-[0_18px_45px_rgba(0,0,0,0.06)]" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default CafeCategory;
