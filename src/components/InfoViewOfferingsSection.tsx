import { BookOpen, Users, Target, BarChart3 } from "lucide-react";

const offerings = [
  {
    icon: BookOpen,
    title: "Live Interactive Classes",
    description: "Learn directly from IITians through engaging live sessions designed to boost your JEE preparation.",
    gradient: "from-blue-500 to-blue-600",
  },
  {
    icon: Users,
    title: "Personalized Doubt Solving",
    description: "One-on-one doubt clearing sessions to strengthen your weak areas and build confidence.",
    gradient: "from-purple-500 to-purple-600",
  },
  {
    icon: Target,
    title: "Structured Study Plans",
    description: "Comprehensive study schedules with regular mock tests for guaranteed improvement.",
    gradient: "from-green-500 to-green-600",
  },
  {
    icon: BarChart3,
    title: "Performance Analytics",
    description: "Track your progress with detailed analytics and personalized progress reports.",
    gradient: "from-orange-500 to-orange-600",
  },
];

const InfoViewOfferingsSection = () => {
  return (
    <section className="py-20 bg-white" id="offerings">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="inline-block px-4 py-1.5 rounded-full bg-blue-100 text-blue-700 font-medium text-sm mb-4">
            Our Offerings
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
            Everything You Need to Crack JEE
          </h2>
          <p className="text-gray-600 text-lg">
            Comprehensive preparation with expert guidance every step of the way
          </p>
        </div>

        {/* Offerings Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {offerings.map((offering, index) => (
            <div
              key={offering.title}
              className="group bg-white rounded-2xl p-6 shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 border border-gray-100"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              {/* Icon */}
              <div className={`w-14 h-14 rounded-xl bg-gradient-to-r ${offering.gradient} flex items-center justify-center mb-5 group-hover:shadow-xl transition-shadow duration-300`}>
                <offering.icon className="w-7 h-7 text-white" />
              </div>

              {/* Content */}
              <h3 className="text-xl font-semibold text-gray-800 mb-3">
                {offering.title}
              </h3>
              <p className="text-gray-600 leading-relaxed">
                {offering.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default InfoViewOfferingsSection;