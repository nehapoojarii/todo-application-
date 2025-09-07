import React from "react";

const Landing = ({ onGetStarted }) => {

  const features = [
    {
      icon: "✅",
      title: "Task Management",
      description: "Create, edit, and organize your tasks with ease. Set priorities and due dates to stay on track."
    },
    {
      icon: "📊",
      title: "Progress Tracking",
      description: "Monitor your productivity with detailed statistics and completion rates."
    },
    {
      icon: "🎯",
      title: "Smart Filtering",
      description: "Filter tasks by priority, date, or completion status to focus on what matters most."
    },
    {
      icon: "💾",
      title: "Auto-Save",
      description: "Your tasks are automatically saved locally. Never lose your progress again."
    },
    {
      icon: "⚠️",
      title: "Overdue Detection",
      description: "Visual indicators and alerts for overdue tasks to keep you on schedule."
    },
    {
      icon: "🎨",
      title: "Beautiful Interface",
      description: "Clean, modern design with smooth animations and responsive layout."
    },
    {
      icon: "⌨️",
      title: "Keyboard Shortcuts",
      description: "Quick actions with Enter to save and Escape to cancel for power users."
    },
    {
      icon: "📱",
      title: "Mobile Friendly",
      description: "Works perfectly on all devices - desktop, tablet, and mobile phones."
    }
  ];

  const testimonials = [
    {
      name: "Sarah Johnson",
      role: "Project Manager",
      content: "This todo app has revolutionized how I manage my daily tasks. The priority system is fantastic!",
      avatar: "👩‍💼"
    },
    {
      name: "Mike Chen",
      role: "Software Developer",
      content: "Clean interface, great features. I love the overdue task detection and statistics dashboard.",
      avatar: "👨‍💻"
    },
    {
      name: "Emily Davis",
      role: "Student",
      content: "Perfect for managing assignments and deadlines. The filtering options are incredibly useful.",
      avatar: "👩‍🎓"
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50">
      {/* Navigation */}
      <nav className="bg-white/80 backdrop-blur-md shadow-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <div className="flex items-center space-x-2">
              <span className="text-2xl">📝</span>
              <span className="text-xl font-bold text-gray-800">TodoMaster</span>
            </div>
            <button
              onClick={onGetStarted}
              className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg font-medium transition-colors"
            >
              Get Started
            </button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto text-center">
          <div className="mb-8">
            <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6">
              Organize Your Life with
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600">
                {" "}TodoMaster
              </span>
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-8">
              The most intuitive and powerful todo application to help you stay organized, 
              boost productivity, and achieve your goals. Simple yet feature-rich.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button
                onClick={onGetStarted}
                className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white px-8 py-4 rounded-lg font-semibold text-lg transition-all transform hover:scale-105 shadow-lg"
              >
                Start Organizing Now 🚀
              </button>
              <div className="flex items-center justify-center space-x-6 text-gray-600">
                <div className="flex items-center space-x-2">
                  <span className="text-green-500">✓</span>
                  <span>No signup required</span>
                </div>
                <div className="flex items-center space-x-2">
                  <span className="text-green-500">✓</span>
                  <span>100% Free</span>
                </div>
                <div className="flex items-center space-x-2">
                  <span className="text-green-500">✓</span>
                  <span>Works offline</span>
                </div>
              </div>
            </div>
          </div>
          
          {/* Hero Image/Preview */}
          <div className="mt-16 relative">
            <div className="bg-white rounded-2xl shadow-2xl p-8 max-w-4xl mx-auto">
              <div className="bg-gradient-to-br from-blue-50 to-indigo-100 rounded-lg p-6">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-lg font-semibold text-gray-800">My Tasks</h3>
                  <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm">5 tasks</span>
                </div>
                <div className="space-y-3">
                  <div className="bg-white p-3 rounded-lg shadow-sm flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <input type="checkbox" className="h-4 w-4 text-blue-600 rounded" />
                      <span className="text-gray-800">Complete project proposal</span>
                    </div>
                    <span className="bg-red-100 text-red-800 px-2 py-1 rounded-full text-xs">High</span>
                  </div>
                  <div className="bg-white p-3 rounded-lg shadow-sm flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <input type="checkbox" checked className="h-4 w-4 text-blue-600 rounded" />
                      <span className="text-gray-500 line-through">Review team feedback</span>
                    </div>
                    <span className="bg-green-100 text-green-800 px-2 py-1 rounded-full text-xs">Low</span>
                  </div>
                  <div className="bg-white p-3 rounded-lg shadow-sm flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <input type="checkbox" className="h-4 w-4 text-blue-600 rounded" />
                      <span className="text-gray-800">Schedule client meeting</span>
                    </div>
                    <span className="bg-yellow-100 text-yellow-800 px-2 py-1 rounded-full text-xs">Medium</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Everything You Need to Stay Organized
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Powerful features designed to make task management effortless and enjoyable.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <div
                key={index}
                className="text-center p-6 rounded-xl hover:shadow-lg transition-shadow"
              >
                <div className="text-4xl mb-4">{feature.icon}</div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">{feature.title}</h3>
                <p className="text-gray-600">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Statistics Section */}
      <section className="py-20 bg-gradient-to-r from-blue-600 to-purple-600 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">Trusted by Productive People</h2>
            <p className="text-xl opacity-90">Join thousands who have transformed their productivity</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-4xl font-bold mb-2">10K+</div>
              <div className="text-lg opacity-90">Active Users</div>
            </div>
            <div>
              <div className="text-4xl font-bold mb-2">1M+</div>
              <div className="text-lg opacity-90">Tasks Completed</div>
            </div>
            <div>
              <div className="text-4xl font-bold mb-2">99%</div>
              <div className="text-lg opacity-90">Satisfaction Rate</div>
            </div>
            <div>
              <div className="text-4xl font-bold mb-2">24/7</div>
              <div className="text-lg opacity-90">Available</div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">What Our Users Say</h2>
            <p className="text-xl text-gray-600">Real feedback from real users</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <div key={index} className="bg-white p-6 rounded-xl shadow-lg">
                <div className="flex items-center mb-4">
                  <span className="text-3xl mr-3">{testimonial.avatar}</span>
                  <div>
                    <h4 className="font-semibold text-gray-900">{testimonial.name}</h4>
                    <p className="text-gray-600 text-sm">{testimonial.role}</p>
                  </div>
                </div>
                <p className="text-gray-700 italic">"{testimonial.content}"</p>
                <div className="flex text-yellow-400 mt-3">
                  {"★".repeat(5)}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-br from-blue-50 to-indigo-100">
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-gray-900 mb-6">
            Ready to Transform Your Productivity?
          </h2>
          <p className="text-xl text-gray-600 mb-8">
            Join thousands of users who have already revolutionized their task management. 
            Start your journey to better organization today.
          </p>
          <button
            onClick={onGetStarted}
            className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white px-12 py-4 rounded-lg font-semibold text-xl transition-all transform hover:scale-105 shadow-lg"
          >
            Get Started for Free 🎉
          </button>
          <p className="text-gray-500 mt-4">No signup required • Start organizing immediately</p>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="md:col-span-1">
              <div className="flex items-center space-x-2 mb-4">
                <span className="text-2xl">📝</span>
                <span className="text-xl font-bold">TodoMaster</span>
              </div>
              <p className="text-gray-400">
                The ultimate task management solution for productive individuals and teams. 
                Simple, powerful, and completely free to use.
              </p>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Features</h4>
              <ul className="space-y-2 text-gray-400">
                <li>Task Management</li>
                <li>Priority System</li>
                <li>Progress Tracking</li>
                <li>Smart Filtering</li>
                <li>Overdue Detection</li>
                <li>Auto-Save</li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Support</h4>
              <ul className="space-y-2 text-gray-400">
                <li>Help Center</li>
                <li>User Guide</li>
                <li>Contact Us</li>
                <li>Bug Reports</li>
                <li>Feature Requests</li>
                <li>Privacy Policy</li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
            <p>&copy; 2024 TodoMaster. All rights reserved. Made with ❤️ for productivity enthusiasts.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Landing;