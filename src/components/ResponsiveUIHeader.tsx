import { Store, MapPin } from "lucide-react";

const ResponsiveUIHeader = () => {
  return (
    <header className="w-full py-8 md:py-12 bg-gradient-to-r from-green-400 via-blue-500 to-purple-600">
      <div className="container mx-auto px-4">
        <div className="flex flex-col items-center text-center">
          <div className="flex items-center gap-3 mb-3">
            <div className="p-3 rounded-full bg-white/20 backdrop-blur-sm">
              <Store className="w-8 h-8 text-white" />
            </div>
          </div>
          <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-2">
            Welcome to
          </h1>
          <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold text-yellow-300">
            All-in-One General Store
          </h2>
          <p className="text-white/90 mt-3 text-lg flex items-center gap-2">
            <MapPin className="w-4 h-4" />
            Sawad Bhandar
          </p>
        </div>
      </div>
    </header>
  );
};

export default ResponsiveUIHeader;
