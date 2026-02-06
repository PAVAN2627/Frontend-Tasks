import { CheckCircle2, Rocket, BookMarked, MessageCircle, Video, CreditCard, Users } from "lucide-react";

const features = [
  { icon: BookMarked, label: "Study Material" },
  { icon: CheckCircle2, label: "Practice Tests" },
  { icon: MessageCircle, label: "Doubt Mentors" },
  { icon: Video, label: "Video Lectures" },
  { icon: CreditCard, label: "Flexible Subscription" },
  { icon: Users, label: "Expert Faculty" },
];

const InfoViewCareerSection = () => {
  return (
    <section className="py-20 bg-white" id="career">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div>
            <span className="inline-block px-4 py-1.5 rounded-full bg-green-100 text-green-700 font-medium text-sm mb-4">
              Why Choose Us
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-6">
              The Best Place for Your{" "}
              <span className="bg-gradient-to-r from-blue-500 to-purple-600 bg-clip-text text-transparent">Best Career</span>
            </h2>
            <p className="text-gray-600 text-lg mb-8 leading-relaxed">
              We ensure that your hard work and our dedicated teaching will give you bright results. 
              Join thousands of successful students who achieved their IIT dreams with us.
            </p>

            {/* Features List */}
            <div className="grid grid-cols-2 gap-4 mb-8">
              {features.map((feature, index) => (
                <div
                  key={feature.label}
                  className="flex items-center gap-3 p-3 rounded-xl bg-gray-50 border border-gray-200 hover:border-blue-300 hover:shadow-lg transition-all duration-200"
                  style={{ animationDelay: `${index * 0.05}s` }}
                >
                  <div className="w-10 h-10 rounded-lg bg-blue-100 flex items-center justify-center flex-shrink-0">
                    <feature.icon className="w-5 h-5 text-blue-600" />
                  </div>
                  <span className="font-medium text-gray-800 text-sm">{feature.label}</span>
                </div>
              ))}
            </div>

            <button className="px-8 py-4 bg-gradient-to-r from-blue-500 to-purple-600 text-white font-semibold rounded-xl hover:shadow-xl transition-all duration-300 hover:-translate-y-1 flex items-center gap-2 group">
              <Rocket className="w-5 h-5" />
              Start Your Journey
            </button>
          </div>

          {/* Right Content - Decorative Card */}
          <div className="relative">
            <div className="absolute inset-0 bg-gradient-to-r from-blue-500 to-purple-600 rounded-3xl rotate-3 opacity-20" />
            <div className="relative bg-white rounded-3xl p-8 shadow-2xl border border-gray-100">
              {/* Quote */}
              <div className="text-center">
                <div className="w-16 h-16 mx-auto mb-6 rounded-full bg-gradient-to-r from-blue-500 to-purple-600 flex items-center justify-center shadow-lg">
                  <Rocket className="w-8 h-8 text-white" />
                </div>
                <blockquote className="text-2xl font-semibold text-gray-800 mb-4">
                  "Dreams don't work unless you do!"
                </blockquote>
                <p className="text-gray-600 mb-8">
                  Join us and turn your IIT dream into reality with dedicated guidance and hard work.
                </p>

                {/* Success Stats */}
                <div className="grid grid-cols-3 gap-4 pt-6 border-t border-gray-200">
                  <div className="text-center">
                    <div className="text-2xl font-bold text-blue-600">5000+</div>
                    <div className="text-xs text-gray-600">Hours of Content</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-purple-600">1000+</div>
                    <div className="text-xs text-gray-600">Practice Tests</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-green-600">24/7</div>
                    <div className="text-xs text-gray-600">Support</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default InfoViewCareerSection;