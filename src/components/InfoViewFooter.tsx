import { GraduationCap, Mail, Phone, MapPin } from "lucide-react";

const InfoViewFooter = () => {
  return (
    <footer className="bg-gray-800 text-white py-12">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-3 gap-8 mb-8">
          {/* Brand */}
          <div>
            <a href="#" className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 rounded-xl bg-blue-600 flex items-center justify-center">
                <GraduationCap className="w-5 h-5 text-white" />
              </div>
              <span className="font-bold text-xl">
                JEE<span className="text-blue-400">Master</span>
              </span>
            </a>
            <p className="text-gray-300 text-sm leading-relaxed">
              Your trusted partner for JEE preparation. Learn from the best, become the best.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold text-lg mb-4">Quick Links</h4>
            <ul className="space-y-2 text-sm text-gray-300">
              <li><a href="#" className="hover:text-blue-400 transition-colors">Home</a></li>
              <li><a href="#offerings" className="hover:text-blue-400 transition-colors">Our Offerings</a></li>
              <li><a href="#performers" className="hover:text-blue-400 transition-colors">Top Performers</a></li>
              <li><a href="#career" className="hover:text-blue-400 transition-colors">Why Choose Us</a></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-semibold text-lg mb-4">Contact Us</h4>
            <ul className="space-y-3 text-sm text-gray-300">
              <li className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-blue-400" />
                <span>contact@jeemaster.com</span>
              </li>
              <li className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-blue-400" />
                <span>+91 98765 43210</span>
              </li>
              <li className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-blue-400" />
                <span>New Delhi, India</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-gray-700 text-center text-sm text-gray-400">
          <p>© 2026 JEEMaster. All rights reserved. All the best for your JEE journey! 🚀</p>
        </div>
      </div>
    </footer>
  );
};

export default InfoViewFooter;