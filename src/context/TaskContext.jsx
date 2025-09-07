import React, { createContext, useState, useContext, useEffect } from "react";

export const TaskContext = createContext();
export const useTasks = () => useContext(TaskContext);

export const TaskProvider = ({ children }) => {
  const [tasks, setTasks] = useState(() => {
    const savedTasks = localStorage.getItem('todoTasks');
    return savedTasks ? JSON.parse(savedTasks) : [
      { 
        id: 1, 
        title: "Welcome to your Todo App!", 
        date: new Date().toISOString().split('T')[0], 
        priority: "Medium",
        completed: false,
        createdAt: new Date().toISOString()
      },
    ];
  });
  
  const [filters, setFilters] = useState({ 
    date: null, 
    priority: "All", 
    status: "All" 
  });

  // Save tasks to localStorage whenever tasks change
  useEffect(() => {
    localStorage.setItem('todoTasks', JSON.stringify(tasks));
  }, [tasks]);

  const addTask = (task) => {
    const newTask = {
      ...task,
      id: Date.now(),
      completed: false,
      createdAt: new Date().toISOString()
    };
    setTasks((prev) => [...prev, newTask]);
  };

  const removeTask = (id) =>
    setTasks((prev) => prev.filter((task) => task.id !== id));

  const toggleTask = (id) =>
    setTasks((prev) =>
      prev.map((task) =>
        task.id === id ? { ...task, completed: !task.completed } : task
      )
    );

  const updateTask = (id, updatedTask) =>
    setTasks((prev) =>
      prev.map((task) =>
        task.id === id ? { ...task, ...updatedTask } : task
      )
    );

  const updateFilters = (newFilters) =>
    setFilters((prev) => ({ ...prev, ...newFilters }));

  const clearCompleted = () =>
    setTasks((prev) => prev.filter((task) => !task.completed));

  return (
    <TaskContext.Provider value={{ 
      tasks, 
      addTask, 
      removeTask, 
      toggleTask, 
      updateTask, 
      filters, 
      updateFilters,
      clearCompleted 
    }}>
      {children}
    </TaskContext.Provider>
  );
};
