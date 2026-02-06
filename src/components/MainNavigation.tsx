import { useState } from "react";
import { Book, Code, Store } from "lucide-react";

// Task pages
import InfoViewPage from "./InfoViewPage";
import ReactWindowPage from "./ReactWindowPage"; 
import ResponsiveUIPage from "./ResponsiveUIPage";

type TaskType = 'home' | 'task1' | 'task2' | 'task3';

const MainNavigation = () => {
  const [currentTask, setCurrentTask] = useState<TaskType>('home');

  const tasks = [
    {
      id: 'task1' as const,
      title: 'Task 1',
      subtitle: 'JEE Master - Education Platform',
      description: 'Interactive learning platform for JEE preparation with mentoring and analytics',
      icon: Book,
      color: 'from-blue-500 to-purple-600',
      bgColor: 'bg-blue-50 hover:bg-blue-100'
    },
    {
      id: 'task2' as const,
      title: 'Task 2', 
      subtitle: 'Dhaba Restaurant - Food Ordering',
      description: 'Restaurant menu and registration system with exciting offers',
      icon: Code,
      color: 'from-orange-500 to-red-600',
      bgColor: 'bg-orange-50 hover:bg-orange-100'
    },
    {
      id: 'task3' as const,
      title: 'Task 3',
      subtitle: 'General Store - E-commerce',
      description: 'All-in-one general store with fruits, vegetables and daily essentials',
      icon: Store,
      color: 'from-green-500 to-emerald-600',
      bgColor: 'bg-green-50 hover:bg-green-100'
    }
  ];

  if (currentTask === 'home') {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100">
        <div className="container mx-auto px-4 py-12">
          {/* Header */}
          <div className="text-center mb-16">
            <h1 className="text-5xl md:text-6xl font-bold bg-gradient-to-r from-blue-600 via-purple-600 to-indigo-600 bg-clip-text text-transparent mb-4">
              UI Portfolio
            </h1>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Explore three beautiful user interfaces showcasing different design patterns and interactions
            </p>
          </div>

          {/* Task Cards */}
          <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {tasks.map((task) => (
              <div
                key={task.id}
                className={`${task.bgColor} rounded-2xl p-8 border border-gray-200 shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 cursor-pointer group`}
                onClick={() => setCurrentTask(task.id)}
              >
                <div className="text-center">
                  {/* Icon */}
                  <div className={`w-20 h-20 mx-auto mb-6 rounded-2xl bg-gradient-to-r ${task.color} flex items-center justify-center shadow-lg group-hover:shadow-xl transition-shadow duration-300`}>
                    <task.icon className="w-10 h-10 text-white" />
                  </div>

                  {/* Content */}
                  <h3 className="text-2xl font-bold text-gray-800 mb-2">
                    {task.title}
                  </h3>
                  <h4 className="text-lg font-semibold text-gray-600 mb-3">
                    {task.subtitle}
                  </h4>
                  <p className="text-gray-500 text-sm leading-relaxed mb-6">
                    {task.description}
                  </p>

                  {/* Button */}
                  <button className={`w-full py-3 px-6 bg-gradient-to-r ${task.color} text-white font-semibold rounded-xl hover:shadow-lg transition-all duration-300 group-hover:scale-105`}>
                    View {task.title}
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Back to Portfolio Info */}
          <div className="text-center mt-16">
            <div className="inline-block bg-white/60 backdrop-blur-sm rounded-xl px-6 py-4 shadow-lg border border-white/20">
              <p className="text-gray-600">
                🎨 Click on any task above to explore the interface
              </p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Render task pages
  return (
    <div className="min-h-screen">
      {/* Back Button - Compact with just arrow */}
      <div className="fixed top-6 left-6 z-[100]">
        <button
          onClick={() => setCurrentTask('home')}
          className="group p-3 bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-bold rounded-full shadow-2xl hover:shadow-indigo-500/50 hover:scale-110 transition-all duration-300 border-2 border-white/20"
        >
          <svg 
            className="w-5 h-5 group-hover:-translate-x-1 transition-transform duration-300" 
            fill="none" 
            stroke="currentColor" 
            viewBox="0 0 24 24"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
          </svg>
        </button>
      </div>

      {/* Task Content */}
      <div>
        {currentTask === 'task1' && <InfoViewPage />}
        {currentTask === 'task2' && <ReactWindowPage />}
        {currentTask === 'task3' && <ResponsiveUIPage />}
      </div>
    </div>
  );
};

export default MainNavigation;