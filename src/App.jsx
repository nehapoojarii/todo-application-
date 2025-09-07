import React, { useState } from "react";
import { TaskProvider } from "./context/TaskContext";
import Landing from "./pages/Landing";
import Home from "./pages/Home";

const App = () => {
  const [showApp, setShowApp] = useState(false);

  const handleGetStarted = () => {
    setShowApp(true);
  };

  const handleBackToLanding = () => {
    setShowApp(false);
  };

  if (!showApp) {
    return <Landing onGetStarted={handleGetStarted} />;
  }

  return (
    <TaskProvider>
      <div className="relative">
        {/* Back to Landing Button */}
        <button
          onClick={handleBackToLanding}
          className="fixed top-4 left-4 z-50 bg-white/90 backdrop-blur-sm hover:bg-white text-gray-700 px-4 py-2 rounded-lg shadow-md transition-all hover:shadow-lg flex items-center space-x-2"
        >
          <span>←</span>
          <span>Back to Home</span>
        </button>
        <Home />
      </div>
    </TaskProvider>
  );
};

export default App;