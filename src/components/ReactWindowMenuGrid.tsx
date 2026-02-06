import { IndianRupee, Star, Timer, Flame } from "lucide-react";

const menuItems = [
  { name: "Butter Chicken", price: 320, rating: 4.8, time: "20 min", popular: true, image: "🍗" },
  { name: "Dal Makhani", price: 280, rating: 4.7, time: "15 min", popular: true, image: "🍲" },
  { name: "Naan", price: 60, rating: 4.6, time: "5 min", popular: false, image: "🫓" },
  { name: "Paneer Tikka", price: 350, rating: 4.9, time: "25 min", popular: true, image: "🧀" },
  { name: "Biryani", price: 420, rating: 4.8, time: "35 min", popular: true, image: "🍚" },
  { name: "Lassi", price: 80, rating: 4.5, time: "2 min", popular: false, image: "🥛" },
  { name: "Tandoori Roti", price: 40, rating: 4.4, time: "8 min", popular: false, image: "🫓" },
  { name: "Rajma Chawal", price: 250, rating: 4.6, time: "18 min", popular: false, image: "🍚" },
  { name: "Chole Bhature", price: 200, rating: 4.7, time: "22 min", popular: true, image: "🫘" },
  { name: "Gulab Jamun", price: 120, rating: 4.9, time: "5 min", popular: false, image: "🍮" },
  { name: "Masala Chai", price: 30, rating: 4.8, time: "3 min", popular: true, image: "☕" },
  { name: "Samosa", price: 50, rating: 4.5, time: "8 min", popular: false, image: "🥟" }
];

const ReactWindowMenuGrid = () => {
  return (
    <div className="py-12">
      <div className="container mx-auto px-4">
        <div className="text-center mb-10">
          <h2 className="text-4xl font-bold text-gray-800 mb-4">Our Delicious Menu</h2>
          <p className="text-gray-600 text-lg">Authentic taste that brings back memories</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {menuItems.map((item, index) => (
            <div
              key={item.name}
              className="group bg-white rounded-2xl p-6 shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 border border-gray-100 relative overflow-hidden"
            >
              {/* Popular badge */}
              {item.popular && (
                <div className="absolute top-4 right-4 bg-gradient-to-r from-red-500 to-orange-500 text-white px-2 py-1 rounded-full text-xs font-bold flex items-center gap-1">
                  <Flame className="w-3 h-3" />
                  Popular
                </div>
              )}

              {/* Food image/emoji */}
              <div className="text-center mb-4">
                <div className="text-6xl mb-2 group-hover:scale-110 transition-transform duration-300">
                  {item.image}
                </div>
                <h3 className="text-xl font-bold text-gray-800 group-hover:text-orange-600 transition-colors">
                  {item.name}
                </h3>
              </div>

              {/* Details */}
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-1 text-yellow-500">
                    <Star className="w-4 h-4 fill-current" />
                    <span className="text-sm font-medium text-gray-800">{item.rating}</span>
                  </div>
                  <div className="flex items-center gap-1 text-gray-600">
                    <Timer className="w-4 h-4" />
                    <span className="text-sm">{item.time}</span>
                  </div>
                </div>

                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-1 text-green-600 font-bold text-lg">
                    <IndianRupee className="w-5 h-5" />
                    <span>{item.price}</span>
                  </div>
                  <button className="bg-gradient-to-r from-orange-500 to-red-500 text-white px-4 py-2 rounded-lg font-semibold hover:from-orange-600 hover:to-red-600 transition-all duration-300 transform hover:scale-105 text-sm">
                    Add to Cart
                  </button>
                </div>
              </div>

              {/* Hover effect */}
              <div className="absolute inset-0 bg-gradient-to-t from-orange-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
            </div>
          ))}
        </div>

        {/* Call to action */}
        <div className="text-center mt-12">
          <div className="inline-block bg-gradient-to-r from-orange-500 to-red-500 text-white px-8 py-4 rounded-2xl shadow-lg">
            <p className="text-lg font-semibold mb-2">Hungry? Order Now!</p>
            <p className="text-sm opacity-90">Call us at +91 98765-43210 for takeaway</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ReactWindowMenuGrid;