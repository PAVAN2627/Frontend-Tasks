import DhabaHeader from "@/components/DhabaHeader";
import RegistrationForm from "@/components/RegistrationForm";
import ExcitingOffers from "@/components/ExcitingOffers";
import MenuButton from "@/components/MenuButton";
import MenuGrid from "@/components/MenuGrid";
import dhabaBackground from "@/assets/dhaba-background.jpg";

const Index = () => {
  return (
    <div 
      className="min-h-screen bg-background"
      style={{
        backgroundImage: `url(${dhabaBackground})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundAttachment: 'fixed',
      }}
    >
      {/* Overlay for better readability */}
      <div className="min-h-screen bg-background/60">
        {/* Header Section */}
        <DhabaHeader />

        {/* Main Content */}
        <div className="flex flex-col md:flex-row gap-4 p-4">
          {/* Left Side - Offers Circle */}
          <div className="flex items-start justify-center md:w-1/3">
            <ExcitingOffers />
          </div>

          {/* Right Side - Registration Form */}
          <div className="md:w-2/3">
            <RegistrationForm />
          </div>
        </div>

        {/* Menu Button */}
        <div className="p-4">
          <MenuButton />
        </div>

        {/* Menu Grid */}
        <MenuGrid />
      </div>
    </div>
  );
};

export default Index;
