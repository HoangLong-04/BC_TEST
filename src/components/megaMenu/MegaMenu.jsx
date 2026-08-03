import Logo from "./components/Logo";
import MenuItems from "./components/MenuItems";
import AuthButtons from "./components/AuthButtons";
import { useState } from "react";
import {  Menu, X } from "lucide-react";

function MegaMenu() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  return (
    <header className="relative">
      <div className="flex justify-between items-center py-4 px-5 md:py-6 md:px-21.5">
        <Logo />
        <div className="hidden lg:flex items-center gap-10">
          <MenuItems /> <AuthButtons />
        </div>
        {/* Mobile Hamburger */}
        <button
          className="lg:hidden p-2"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          aria-label="Toggle menu"
        >
          {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>
      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="lg:hidden absolute top-full left-0 w-full bg-white border-t border-gray-100 shadow-lg z-50">
          <div className="flex flex-col gap-5 p-5">
            <MenuItems mobile /> <AuthButtons mobile />
          </div>
        </div>
      )}
    </header>
  );
}

export default MegaMenu;
