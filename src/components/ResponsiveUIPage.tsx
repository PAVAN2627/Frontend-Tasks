import ResponsiveUIHeader from "./ResponsiveUIHeader";
import ResponsiveUIInfoCards from "./ResponsiveUIInfoCards";
import ResponsiveUIOfferBanner from "./ResponsiveUIOfferBanner";
import ResponsiveUIRatingSection from "./ResponsiveUIRatingSection";
import ResponsiveUIProductCategories from "./ResponsiveUIProductCategories";
import ResponsiveUIFooter from "./ResponsiveUIFooter";

const ResponsiveUIPage = () => {
  return (
    <div className="min-h-screen bg-gray-50">
      <ResponsiveUIHeader />
      <main>
        <ResponsiveUIInfoCards />
        <ResponsiveUIOfferBanner />
        <ResponsiveUIRatingSection />
        <ResponsiveUIProductCategories />
      </main>
      <ResponsiveUIFooter />
    </div>
  );
};

export default ResponsiveUIPage;