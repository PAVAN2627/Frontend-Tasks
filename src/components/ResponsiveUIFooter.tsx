import { Phone, Mail, MapPin, Clock, Calendar } from "lucide-react";

const ResponsiveUIFooter = () => {
  return (
    <footer className="bg-gradient-to-r from-gray-800 via-gray-900 to-black text-white pt-12 pb-6">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          {/* About */}
          <div>
            <h4 className="text-lg font-bold mb-4 text-yellow-400">About Our Store</h4>
            <p className="text-gray-300 text-sm leading-relaxed">
              All-in-One General Store is your friendly neighborhood shop offering fresh fruits,
              vegetables, dairy, and daily essentials — all at unbeatable prices. Grab it and
              eat it well and say "Aaye haaye sawad he aagya..."
            </p>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-lg font-bold mb-4 text-yellow-400">Contact Us</h4>
            <ul className="space-y-3 text-sm">
              <li className="flex items-center gap-3 text-gray-300">
                <Phone className="w-4 h-4 text-blue-400" />
                +91 9876543210
              </li>
              <li className="flex items-center gap-3 text-gray-300">
                <Mail className="w-4 h-4 text-blue-400" />
                support@allinone.store
              </li>
              <li className="flex items-start gap-3 text-gray-300">
                <MapPin className="w-4 h-4 text-blue-400 mt-0.5" />
                <span>B-1, Connaught Place, New Delhi</span>
              </li>
            </ul>
          </div>

          {/* Timings */}
          <div>
            <h4 className="text-lg font-bold mb-4 text-yellow-400">Store Timings</h4>
            <ul className="space-y-3 text-sm">
              <li className="flex items-center gap-3 text-gray-300">
                <Clock className="w-4 h-4 text-green-400" />
                Mon–Sat: 8 AM – 9 PM
              </li>
              <li className="flex items-center gap-3 text-gray-300">
                <Clock className="w-4 h-4 text-green-400" />
                Sunday: 9 AM – 5 PM
              </li>
              <li className="flex items-center gap-3 text-gray-300">
                <Calendar className="w-4 h-4 text-green-400" />
                Open on all Holidays
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-700 pt-6">
          <p className="text-center text-gray-400 text-sm">
            © 2025 All-in-One General Store. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default ResponsiveUIFooter;