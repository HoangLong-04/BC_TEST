import MegaMenu from "../../components/megaMenu/MegaMenu";

import HeroCarousel from "../../components/heroSection/HeroCarousel";
import MainSection from "../../components/mainSection/MainSection";

function GeneralLayout() {
  return (
    <div className="w-full">
      <MegaMenu />
      <div className="px-21.5">
        <HeroCarousel />
        <div className="py-30">
          <MainSection />
        </div>
      </div>
    </div>
  );
}

export default GeneralLayout;
