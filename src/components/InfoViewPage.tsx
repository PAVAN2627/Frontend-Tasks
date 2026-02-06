import InfoViewHeader from "./InfoViewHeader";
import InfoViewHeroSection from "./InfoViewHeroSection";
import InfoViewOfferingsSection from "./InfoViewOfferingsSection";
import InfoViewTopPerformersSection from "./InfoViewTopPerformersSection";
import InfoViewCareerSection from "./InfoViewCareerSection";
import InfoViewFooter from "./InfoViewFooter";

const InfoViewPage = () => {
  return (
    <div className="min-h-screen bg-white">
      <InfoViewHeader />
      <main>
        <InfoViewHeroSection />
        <InfoViewOfferingsSection />
        <InfoViewTopPerformersSection />
        <InfoViewCareerSection />
      </main>
      <InfoViewFooter />
    </div>
  );
};

export default InfoViewPage;