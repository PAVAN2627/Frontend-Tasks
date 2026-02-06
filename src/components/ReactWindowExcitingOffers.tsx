import { Sparkles, Gift, Percent } from "lucide-react";

const ReactWindowExcitingOffers = () => {
  return (
    <div className="relative w-80 h-80 mx-auto">
      {/* Outer rotating ring */}
      <div className="absolute inset-0 rounded-full border-4 border-dashed border-yellow-400 animate-spin" style={{ animationDuration: '20s' }} />
      
      {/* Inner circle */}
      <div className="absolute inset-4 bg-gradient-to-br from-yellow-400 via-orange-500 to-red-500 rounded-full shadow-2xl flex items-center justify-center">
        <div className="text-center text-white p-6">
          <div className="mb-4">
            <Gift className="w-12 h-12 mx-auto mb-2" />
            <Sparkles className="w-8 h-8 mx-auto animate-pulse" />
          </div>
          
          <h3 className="text-2xl font-bold mb-2">Exciting</h3>
          <h3 className="text-3xl font-bold mb-3">OFFERS!</h3>
          
          <div className="space-y-2 text-sm">
            <div className="flex items-center justify-center gap-1">
              <Percent className="w-4 h-4" />
              <span className="font-semibold">30% OFF</span>
            </div>
            <div>on Family Meals</div>
            <div className="bg-white/20 rounded-full px-3 py-1 mt-2">
              <span className="text-xs font-medium">Limited Time!</span>
            </div>
          </div>
        </div>
      </div>
      
      {/* Floating elements */}
      <div className="absolute top-4 right-4 w-6 h-6 bg-yellow-300 rounded-full animate-bounce" />
      <div className="absolute bottom-4 left-4 w-4 h-4 bg-orange-300 rounded-full animate-bounce" style={{ animationDelay: '0.5s' }} />
      <div className="absolute top-1/2 left-2 w-3 h-3 bg-red-300 rounded-full animate-bounce" style={{ animationDelay: '1s' }} />
    </div>
  );
};

export default ReactWindowExcitingOffers;