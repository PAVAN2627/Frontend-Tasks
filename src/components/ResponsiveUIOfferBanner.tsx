import { Sparkles, Gift } from "lucide-react";

const ResponsiveUIOfferBanner = () => {
  return (
    <section className="px-4 py-8">
      <div className="container mx-auto">
        <div className="bg-gradient-to-r from-pink-500 via-red-500 to-yellow-500 rounded-2xl p-6 md:p-8 shadow-2xl">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              <div className="p-3 bg-white/20 rounded-full">
                <Gift className="w-8 h-8 text-white" />
              </div>
              <div className="text-center md:text-left">
                <p className="text-white/90 text-sm font-medium flex items-center gap-2 justify-center md:justify-start">
                  <Sparkles className="w-4 h-4" />
                  Exciting Offer Only on Monday
                </p>
                <p className="text-white text-xl md:text-2xl font-bold">
                  Get discount upto 10%
                </p>
              </div>
            </div>
            <button className="bg-white text-red-600 font-semibold px-6 py-3 rounded-full hover:bg-gray-100 transition-colors shadow-lg transform hover:scale-105">
              Shop Now
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ResponsiveUIOfferBanner;
