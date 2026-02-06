import { useState } from "react";
import ReactWindowHeader from "./ReactWindowHeader";
import ReactWindowRegistrationForm from "./ReactWindowRegistrationForm";
import ReactWindowExcitingOffers from "./ReactWindowExcitingOffers";
import ReactWindowMenuButton from "./ReactWindowMenuButton";
import ReactWindowMenuGrid from "./ReactWindowMenuGrid";

const ReactWindowPage = () => {
  const [showMenu, setShowMenu] = useState(false);

  // Create a simple background pattern since we can't use external images
  const backgroundStyle = {
    backgroundImage: `
      repeating-linear-gradient(
        45deg,
        transparent,
        transparent 10px,
        rgba(255,255,255,.1) 10px,
        rgba(255,255,255,.1) 20px
      ),
      linear-gradient(135deg, #f97316 0%, #dc2626 50%, #be185d 100%)
    `,
    backgroundSize: 'cover',
    backgroundPosition: 'center',
    backgroundAttachment: 'fixed',
  };

  return (
    <div 
      className="min-h-screen"
      style={backgroundStyle}
    >
      {/* Overlay for better readability */}
      <div className="min-h-screen bg-black/20">
        {/* Header Section */}
        <ReactWindowHeader />

        {/* Main Content */}
        <div className="flex flex-col lg:flex-row gap-8 p-6">
          {/* Left Side - Offers Circle */}
          <div className="flex items-start justify-center lg:w-1/3">
            <ReactWindowExcitingOffers />
          </div>

          {/* Right Side - Registration Form */}
          <div className="lg:w-2/3">
            <ReactWindowRegistrationForm />
          </div>
        </div>

        {/* Menu Button */}
        <div className="p-6">
          <ReactWindowMenuButton onToggle={setShowMenu} />
        </div>

        {/* Menu Grid - shown conditionally */}
        {showMenu && (
          <div className="bg-white/95 backdrop-blur-sm">
            <ReactWindowMenuGrid />
          </div>
        )}
        
        {/* Footer */}
        <footer className="bg-gray-900/90 backdrop-blur-sm text-white py-8 mt-12">
          <div className="container mx-auto px-4 text-center">
            <h3 className="text-2xl font-bold mb-2">Dhaba Restaurant</h3>
            <p className="text-gray-300 mb-4">Where tradition meets taste</p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-sm">
              <div>
                <h4 className="font-semibold mb-2">Location</h4>
                <p className="text-gray-400">Highway 1, Punjab<br />Open 24/7</p>
              </div>
              <div>
                <h4 className="font-semibold mb-2">Contact</h4>
                <p className="text-gray-400">+91 98765-43210<br />dhaba@restaurant.com</p>
              </div>
              <div>
                <h4 className="font-semibold mb-2">Special</h4>
                <p className="text-gray-400">Free home delivery<br />within 5km radius</p>
              </div>
            </div>
            <div className="mt-6 text-center text-gray-500 text-sm">
              © 2026 Dhaba Restaurant. Made with ❤️ for food lovers.
            </div>
          </div>
        </footer>
      </div>
    </div>
  );
};

export default ReactWindowPage;