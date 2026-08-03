import { ChevronDown } from "lucide-react";
import { useState } from "react";
import DropdownContent from "./DropdownContent";

function MenuItems({ mobile = false }) {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <div className={mobile ? "flex flex-col gap-5" : "flex justify-between items-center gap-6"}>
      <div className="relative">
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="flex items-center gap-2"
        >
          <span>Giải pháp</span>
          <ChevronDown
            className={`transition-transform duration-200 ${
              isOpen ? "rotate-180" : ""
            }`}
            size={18}
          />
        </button>

        {isOpen && (
          <div className="absolute top-full -left-10 mt-2 z-99">
            <DropdownContent />
          </div>
        )}
      </div>

      <p>Thiết bị</p>
      <p>Bảng giá</p>
      <p>Hỗ trợ</p>
    </div>
  );
}

export default MenuItems;
