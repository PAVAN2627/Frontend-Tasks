const ReactWindowHeader = () => {
  return (
    <header className="bg-gradient-to-r from-orange-500 via-red-500 to-pink-500 text-white py-6 shadow-lg">
      <div className="container mx-auto px-4">
        <div className="text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-2">
            🍽️ Dhaba Restaurant
          </h1>
          <p className="text-xl opacity-90">
            Authentic Flavors, Traditional Taste
          </p>
          <div className="mt-3 text-sm opacity-75">
            📍 Highway 1, Punjab | ⏰ Open 24/7
          </div>
        </div>
      </div>
    </header>
  );
};

export default ReactWindowHeader;