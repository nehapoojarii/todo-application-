import React, { useState } from "react";
import { useTasks } from "../context/TaskContext";
import TaskCard from "../components/TaskCard";
import FilterBar from "../components/FilterBar";
import TaskStats from "../components/TaskStats";
import { isSameDate } from "../utils/dateUtils";

const Home = () => {
  const { tasks, addTask, filters, clearCompleted } = useTasks();
  const [newTask, setNewTask] = useState({ 
    title: "", 
    date: new Date().toISOString().split('T')[0], 
    priority: "Medium" 
  });
  const [isAddingTask, setIsAddingTask] = useState(false);

  const handleAdd = () => {
    if (!newTask.title.trim()) {
      alert("Please enter a task title");
      return;
    }
    if (!newTask.date) {
      alert("Please select a date");
      return;
    }
    
    addTask(newTask);
    setNewTask({ 
      title: "", 
      date: new Date().toISOString().split('T')[0], 
      priority: "Medium" 
    });
    setIsAddingTask(false);
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      handleAdd();
    }
  };

  const filteredTasks = tasks.filter((task) => {
    const matchPriority = filters.priority === "All" || task.priority === filters.priority;
    const matchDate = !filters.date || isSameDate(task.date, filters.date);
    const matchStatus = filters.status === "All" || 
      (filters.status === "Completed" && task.completed) ||
      (filters.status === "Pending" && !task.completed);
    return matchPriority && matchDate && matchStatus;
  });

  const completedTasks = tasks.filter(task => task.completed);

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      <div className="max-w-4xl mx-auto p-6 pt-20">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-800 mb-2">
            📝 My Todo App
          </h1>
          <p className="text-gray-600">Stay organized and get things done!</p>
        </div>

        {/* Stats */}
        <TaskStats />

        {/* Add Task Section */}
        <div className="bg-white rounded-lg shadow-md p-6 mb-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-semibold text-gray-800">Add New Task</h2>
            <button
              onClick={() => setIsAddingTask(!isAddingTask)}
              className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-lg transition-colors"
            >
              {isAddingTask ? "Cancel" : "New Task"}
            </button>
          </div>
          
          {isAddingTask && (
            <div className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <input
                  type="text"
                  placeholder="What needs to be done?"
                  value={newTask.title}
                  onChange={(e) => setNewTask({ ...newTask, title: e.target.value })}
                  onKeyPress={handleKeyPress}
                  className="col-span-1 md:col-span-1 border border-gray-300 p-3 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  autoFocus
                />
                <input
                  type="date"
                  value={newTask.date}
                  onChange={(e) => setNewTask({ ...newTask, date: e.target.value })}
                  className="border border-gray-300 p-3 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
                <select
                  value={newTask.priority}
                  onChange={(e) => setNewTask({ ...newTask, priority: e.target.value })}
                  className="border border-gray-300 p-3 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                >
                  <option value="High">High Priority</option>
                  <option value="Medium">Medium Priority</option>
                  <option value="Low">Low Priority</option>
                </select>
              </div>
              <div className="flex gap-3">
                <button 
                  onClick={handleAdd} 
                  className="bg-green-500 hover:bg-green-600 text-white px-6 py-2 rounded-lg transition-colors"
                >
                  Add Task
                </button>
                {completedTasks.length > 0 && (
                  <button
                    onClick={clearCompleted}
                    className="bg-red-500 hover:bg-red-600 text-white px-6 py-2 rounded-lg transition-colors"
                  >
                    Clear Completed ({completedTasks.length})
                  </button>
                )}
              </div>
            </div>
          )}
        </div>

        {/* Filter Bar */}
        <FilterBar />

        {/* Tasks List */}
        <div className="bg-white rounded-lg shadow-md p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-semibold text-gray-800">
              Tasks ({filteredTasks.length})
            </h2>
          </div>
          
          <div className="space-y-3">
            {filteredTasks.length > 0 ? (
              filteredTasks
                .sort((a, b) => {
                  // Sort by completion status first, then by priority, then by date
                  if (a.completed !== b.completed) {
                    return a.completed ? 1 : -1;
                  }
                  const priorityOrder = { High: 3, Medium: 2, Low: 1 };
                  if (priorityOrder[a.priority] !== priorityOrder[b.priority]) {
                    return priorityOrder[b.priority] - priorityOrder[a.priority];
                  }
                  return new Date(a.date) - new Date(b.date);
                })
                .map((task) => <TaskCard key={task.id} task={task} />)
            ) : (
              <div className="text-center py-12">
                <div className="text-6xl mb-4">📋</div>
                <p className="text-gray-500 text-lg">No tasks found.</p>
                <p className="text-gray-400">
                  {filters.priority !== "All" || filters.status !== "All" || filters.date
                    ? "Try adjusting your filters or add a new task."
                    : "Add your first task to get started!"}
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;