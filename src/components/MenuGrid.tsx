interface MenuCategory {
  title: string;
  items: string[];
}

const menuCategories: MenuCategory[] = [
  {
    title: "Starters",
    items: ["Paneer Tikka", "Tomato Soup", "Afghani Chaap", "Gol Gappa", "Tikki", "Fried Rice"],
  },
  {
    title: "South Indian",
    items: ["Masala Dosa", "Idli Sambhar", "Mix Veg. Uttapam", "Onion Dosa", "Vada Sambhar", "Paper Plain Dosa", "Tomato Uttapam"],
  },
  {
    title: "Indian Kitchen",
    items: ["Shahi Paneer", "Kadhai Paneer", "Aloo Gobhi", "Dal Makhni", "Poori Sabji", "Malai Kofta", "Stuff Capsicum"],
  },
  {
    title: "Rice & Salad",
    items: ["Plain Rice", "Jeera Rice", "Fried Rice", "Veg Pulao", "Veg Biryani", "Cheese"],
  },
  {
    title: "Tandoori Bread",
    items: ["Butter Roti", "Missi Roti", "Onion Parantha", "Lacha Parantha", "Butter Naan", "Paneer"],
  },
  {
    title: "Beverages And Other",
    items: ["Cold Cofee", "Cold Drinks", "Badam Milk", "Ice Cream"],
  },
];

const MenuGrid = () => {
  return (
    <div className="grid grid-cols-3 gap-1 p-2">
      {menuCategories.map((category) => (
        <div key={category.title} className="dhaba-menu-card">
          <h3 className="font-bold text-center text-accent mb-2 text-sm">
            {category.title}
          </h3>
          <ul className="text-xs space-y-0.5">
            {category.items.map((item) => (
              <li key={item} className="flex items-start">
                <span className="mr-1">•</span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
};

export default MenuGrid;
