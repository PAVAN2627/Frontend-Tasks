import { MapPin, Heart, Award } from "lucide-react";

const ResponsiveUIInfoCards = () => {
  const cards = [
    {
      icon: MapPin,
      title: "Our Location",
      content: ["B-1, Near Connaught Place", "B-Block, Central Place", "New Delhi"],
    },
    {
      icon: Heart,
      title: "We're Happy to Serve",
      content: ["Fresh Fruits", "Organic Vegetables", "Daily Essentials"],
    },
    {
      icon: Award,
      title: "Why Choose Us",
      content: ["Best Quality Products", "Unbeatable Prices", "Friendly Service"],
    },
  ];

  return (
    <section className="py-12 px-4">
      <div className="container mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {cards.map((card, index) => (
            <div
              key={index}
              className="bg-white rounded-xl p-6 shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-1 border border-gray-200"
            >
              <div className="flex items-center gap-3 mb-4">
                <div className="p-2 rounded-lg bg-gradient-to-r from-green-400 to-blue-500">
                  <card.icon className="w-5 h-5 text-white" />
                </div>
                <h3 className="text-lg font-semibold text-gray-800">{card.title}</h3>
              </div>
              <ul className="space-y-2">
                {card.content.map((item, i) => (
                  <li key={i} className="text-gray-600 text-sm">
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ResponsiveUIInfoCards;
