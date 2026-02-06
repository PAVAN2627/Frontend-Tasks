import { Apple, Carrot, ShoppingBasket } from "lucide-react";

const ResponsiveUIProductCategories = () => {
  const categories = [
    {
      icon: Apple,
      title: "Fruits",
      color: "from-red-500 to-orange-500",
      bgColor: "from-red-100 to-orange-100",
      items: [
        "Banana", "Mango", "Orange", "Strawberry", "Coconut", "Dry Plum",
        "Apple Orange", "Cherry", "Guava", "Olive", "Papaya", "Pineapple",
        "Mulberry", "Watermelon"
      ],
    },
    {
      icon: Carrot,
      title: "Vegetables",
      color: "from-green-500 to-emerald-500",
      bgColor: "from-green-100 to-emerald-100",
      items: [
        "Carrot", "Broccoli", "Cauliflower", "Corn", "Cucumber", "Eggplant",
        "Green Pepper", "Onion", "Potato", "Pumpkin", "Tomato", "Peas",
        "Radish", "Cabbage", "Chilli", "Green Bean"
      ],
    },
    {
      icon: ShoppingBasket,
      title: "Other Items",
      color: "from-purple-500 to-indigo-500",
      bgColor: "from-purple-100 to-indigo-100",
      items: [
        "Milk", "Cheese", "Rice", "Orange Juice", "Soda", "Coffee", "Tea",
        "Flour", "Sugar", "Salt", "Soup", "Baking Powder", "Mustard", "Tissue",
        "Cereal", "Butter", "Bread", "Vanilla", "Eggs", "Ice Cream", "Ketchup"
      ],
    },
  ];

  return (
    <section className="py-12 px-4 bg-gray-50">
      <div className="container mx-auto">
        <div className="text-center mb-10">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-3">
            Welcome To My Store
          </h2>
          <p className="text-gray-600">Explore our wide range of products</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {categories.map((category, index) => (
            <div
              key={index}
              className={`bg-gradient-to-br ${category.bgColor} rounded-2xl p-6 shadow-lg hover:scale-105 transition-transform duration-300 border border-gray-200`}
            >
              <div className="flex items-center gap-3 mb-4">
                <div className={`p-2 rounded-lg bg-gradient-to-r ${category.color}`}>
                  <category.icon className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-xl font-bold text-gray-800">{category.title}</h3>
              </div>
              
              <div className="bg-white/80 rounded-xl p-4">
                <p className="text-sm text-gray-700 leading-relaxed">
                  {category.items.join(", ")}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ResponsiveUIProductCategories;