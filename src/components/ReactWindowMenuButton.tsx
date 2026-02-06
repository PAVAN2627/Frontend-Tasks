import { useState } from "react";
import { Menu, ChefHat } from "lucide-react";

interface MenuButtonProps {
  onToggle?: (isOpen: boolean) => void;
}

const ReactWindowMenuButton = ({ onToggle }: MenuButtonProps) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => {
    const newState = !isMenuOpen;
    setIsMenuOpen(newState);
    onToggle?.(newState);
  };

  return (
    <div className="text-center">
      <button
        onClick={toggleMenu}
        className="group relative overflow-hidden bg-gradient-to-r from-orange-500 to-red-500 text-white px-8 py-4 rounded-2xl shadow-2xl hover:shadow-3xl transition-all duration-300 transform hover:scale-105 hover:-translate-y-1"
      >
        {/* Background animation */}
        <div className="absolute inset-0 bg-gradient-to-r from-red-500 to-orange-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        
        {/* Content */}
        <div className="relative flex items-center gap-3">
          <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center group-hover:rotate-180 transition-transform duration-500">
            {isMenuOpen ? <ChefHat className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </div>
          <div className="text-left">
            <div className="text-xl font-bold">
              {isMenuOpen ? "Close Menu" : "View Our Menu"}
            </div>
            <div className="text-sm opacity-90">
              {isMenuOpen ? "Hide delicious options" : "Discover delicious options"}
            </div>
          </div>
        </div>
        
        {/* Shine effect */}
        <div className="absolute inset-0 -skew-x-12 bg-gradient-to-r from-transparent via-white/10 to-transparent transform -translate-x-full group-hover:translate-x-full transition-transform duration-700" />
      </button>
      
      {/* Menu status indicator */}
      {isMenuOpen && (
        <div className="mt-4 inline-flex items-center gap-2 px-4 py-2 bg-green-100 text-green-700 rounded-full text-sm font-medium">
          <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
          Menu is now visible below
        </div>
      )}
    </div>
  );
};

export default ReactWindowMenuButton;