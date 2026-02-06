import { Trophy, Star } from "lucide-react";

const performers = [
  { name: "Alok", score: "203/300", college: "IIT Delhi", rank: 4 },
  { name: "Vishal", score: "204/300", college: "IIT Delhi", rank: 3 },
  { name: "Amrendra", score: "205/300", college: "IIT Delhi", rank: 2 },
  { name: "Aditya", score: "206/300", college: "IIT Delhi", rank: 1 },
];

const InfoViewTopPerformersSection = () => {
  return (
    <section className="py-20 bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 relative overflow-hidden" id="performers">
      {/* Background decoration */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-blue-500/5 rounded-full blur-3xl" />

      <div className="container mx-auto px-4 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-yellow-100 text-yellow-700 font-medium text-sm mb-4">
            <Trophy className="w-4 h-4" />
            <span>Hall of Fame</span>
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
            Our Top Performers in JEE Advanced
          </h2>
          <p className="text-gray-600 text-lg">
            Students who made us proud with their exceptional results
          </p>
        </div>

        {/* Performers Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-5xl mx-auto">
          {performers.map((performer, index) => (
            <div
              key={performer.name}
              className="group relative bg-white rounded-2xl p-6 shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 border border-gray-100 text-center"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              {/* Rank Badge */}
              {performer.rank === 1 && (
                <div className="absolute -top-3 -right-3 w-10 h-10 bg-gradient-to-r from-yellow-400 to-yellow-500 rounded-full flex items-center justify-center shadow-lg">
                  <Star className="w-5 h-5 text-white fill-current" />
                </div>
              )}

              {/* Avatar */}
              <div className="w-20 h-20 mx-auto mb-4 rounded-full bg-gradient-to-r from-blue-500 to-purple-600 flex items-center justify-center text-2xl font-bold text-white group-hover:shadow-xl transition-shadow duration-300">
                {performer.name.charAt(0)}
              </div>

              {/* Info */}
              <h3 className="text-xl font-semibold text-gray-800 mb-2">
                {performer.name}
              </h3>
              <div className="text-2xl font-bold bg-gradient-to-r from-blue-500 to-purple-600 bg-clip-text text-transparent mb-2">
                {performer.score}
              </div>
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-green-100 text-green-700 text-sm font-medium">
                <span>Got</span>
                <span className="font-semibold">{performer.college}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default InfoViewTopPerformersSection;