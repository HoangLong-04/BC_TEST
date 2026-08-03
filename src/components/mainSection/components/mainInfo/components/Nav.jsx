import { ChevronDown, ShoppingBag, Store, Utensils } from "lucide-react";
import { useState } from "react";

function Nav() {
  const [isOpen, setIsOpen] = useState(false);
  const [selected, setSelected] = useState("food");

  const options = {
    food: { label: "Ăn uống", icon: Utensils },
    retail: { label: "Bán lẻ", icon: Store, isNew: true },
    service: { label: "Dịch vụ", icon: ShoppingBag, isNew: true },
  };
  const currentOption = options[selected];
  const CurrentIcon = currentOption.icon;
  const handleSelect = (value) => {
    setSelected(value);
    setIsOpen(false);
  };
  return (
    <nav className="absolute left-1/2 top-4 z-20 -translate-x-1/2 rounded-full">
      {/* Desktop */}
      <div className="hidden relative items-center gap-2 rounded-b-4xl bg-white backdrop-blur-sm md:flex px-3 pb-3">
        
        {/* Góc trái lõm */}
        <div className="absolute top-0 -left-4 h-4 w-4 bg-[#f5f6ed] rounded-tr-4xl z-99" />

        {/* Góc phải lõm */}
        <div className="absolute top-0 -right-4 h-4 w-4 bg-[#f5f6ed] rounded-tl-4xl z-99" />

        <button className="flex items-center gap-2 rounded-full bg-[#2D2F33] px-6 py-2 text-xs font-semibold text-white shadow-sm">
          <Utensils size={12} /> Ăn uống
        </button>
        <button className="flex items-center gap-1.5 rounded-full px-6 py-2 text-xs font-semibold text-[#292b30] transition hover:bg-[#f7f7f3]">
          <Store size={12} /> Bán lẻ
          <span className="rounded-full bg-lime-400 px-1.5 py-0.5 text-[8px] font-bold text-[#2D2F33]">
            NEW
          </span>
        </button>
        <button className="flex items-center gap-1.5 rounded-full px-6 py-2 text-xs font-semibold text-[#292b30] transition hover:bg-[#f7f7f3]">
          <ShoppingBag size={12} /> Dịch vụ
          <span className="rounded-full bg-lime-400 px-1.5 py-0.5 text-[8px] font-bold text-[#2D2F33]">
            NEW
          </span>
        </button>
      </div>

      {/* Mobile */}
      <div className="relative md:hidden bg-white rounded-b-4xl px-3 pb-3">
        <div className="absolute top-0 -left-4 h-4 w-4 bg-[#f5f6ed] rounded-tr-4xl z-99" />
        <div className="absolute top-0 -right-4 h-4 w-4 bg-[#f5f6ed] rounded-tl-4xl z-99" />
        {/* Selected option */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="flex min-w-[140px] items-center justify-between gap-3 rounded-full bg-[#2D2F33] px-4 py-2.5 text-xs font-semibold text-white shadow-lg transition hover:bg-[#3a3c40]"
        >
          <div className="flex items-center gap-2">
            <CurrentIcon size={14} /> <span>{currentOption.label}</span>
            {currentOption.isNew && (
              <span className="rounded-full bg-lime-400 px-1.5 py-0.5 text-[8px] font-bold text-[#2D2F33]">
                NEW
              </span>
            )}
          </div>
          <ChevronDown
            size={14}
            className={`transition-transform duration-200 ${isOpen ? "rotate-180" : ""}`}
          />
        </button>
        {/* Dropdown */}
        {isOpen && (
          <div className="absolute left-0 top-full mt-2 w-full min-w-[170px] overflow-hidden rounded-2xl bg-[#2D2F33] p-1.5 shadow-xl">
            {/* Ăn uống */}
            <button
              onClick={() => handleSelect("food")}
              className={`flex w-full items-center gap-2 rounded-xl px-3 py-2.5 text-left text-xs font-semibold text-white transition ${selected === "food" ? "bg-white/10" : "hover:bg-white/5"}`}
            >
              <Utensils size={14} />
              <span className="flex-1">Ăn uống</span>
            </button>
            {/* Bán lẻ */}
            <button
              onClick={() => handleSelect("retail")}
              className={`flex w-full items-center gap-2 rounded-xl px-3 py-2.5 text-left text-xs font-semibold text-white transition ${selected === "retail" ? "bg-white/10" : "hover:bg-white/5"}`}
            >
              <Store size={14} /> <span className="flex-1">Bán lẻ</span>
              <span className="rounded-full bg-lime-400 px-1.5 py-0.5 text-[8px] font-bold text-[#2D2F33]">
                NEW
              </span>
            </button>
            {/* Dịch vụ */}
            <button
              onClick={() => handleSelect("service")}
              className={`flex w-full items-center gap-2 rounded-xl px-3 py-2.5 text-left text-xs font-semibold text-white transition ${selected === "service" ? "bg-white/10" : "hover:bg-white/5"}`}
            >
              <ShoppingBag size={14} /> <span className="flex-1">Dịch vụ</span>
              <span className="rounded-full bg-lime-400 px-1.5 py-0.5 text-[8px] font-bold text-[#2D2F33]">
                NEW
              </span>
            </button>
          </div>
        )}
      </div>
    </nav>
  );
}

export default Nav;
