import React, { useState } from "react";
import { useTasks } from "../context/TaskContext";
import { formatDate, isOverdue } from "../utils/dateUtils";
import PriorityBadge from "./PriorityBadge";

const TaskCard = ({ task }) => {
  const { removeTask, toggleTask, updateTask } = useTasks();
  const [isEditing, setIsEditing] = useState(false);
  const [editedTask, setEditedTask] = useState({
    title: task.title,
    date: task.date,
    priority: task.priority
  });

  const handleSave = () => {
    if (!editedTask.title.trim()) {
      alert("Task title cannot be empty");
      return;
    }
    updateTask(task.id, editedTask);
    setIsEditing(false);
  };

  const handleCancel = () => {
    setEditedTask({
      title: task.title,
      date: task.date,
      priority: task.priority
    });
    setIsEditing(false);
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      handleSave();
    } else if (e.key === 'Escape') {
      handleCancel();
    }
  };

  const taskIsOverdue = isOverdue(task.date) && !task.completed;

  if (isEditing) {
    return (
      <div className="p-4 border-2 border-blue-300 rounded-lg bg-blue-50">
        <div className="space-y-3">
          <input
            type="text"
            value={editedTask.title}
            onChange={(e) => setEditedTask({ ...editedTask, title: e.target.value })}
            onKeyPress={handleKeyPress}
            className="w-full p-2 border border-gray-300 rounded focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            autoFocus
          />
          <div className="flex gap-2">
            <input
              type="date"
              value={editedTask.date}
              onChange={(e) => setEditedTask({ ...editedTask, date: e.target.value })}
              className="p-2 border border-gray-300 rounded focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
            <select
              value={editedTask.priority}
              onChange={(e) => setEditedTask({ ...editedTask, priority: e.target.value })}
              className="p-2 border border-gray-300 rounded focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option value="High">High</option>
              <option value="Medium">Medium</option>
              <option value="Low">Low</option>
            </select>
          </div>
          <div className="flex gap-2">
            <button
              onClick={handleSave}
              className="bg-green-500 hover:bg-green-600 text-white px-3 py-1 rounded text-sm transition-colors"
            >
              Save
            </button>
            <button
              onClick={handleCancel}
              className="bg-gray-500 hover:bg-gray-600 text-white px-3 py-1 rounded text-sm transition-colors"
            >
              Cancel
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className={`p-4 border rounded-lg shadow-sm transition-all hover:shadow-md ${
      task.completed 
        ? 'bg-gray-50 border-gray-200' 
        : taskIsOverdue 
          ? 'bg-red-50 border-red-200' 
          : 'bg-white border-gray-200'
    }`}>
      <div className="flex items-start justify-between">
        <div className="flex items-start gap-3 flex-1">
          <input
            type="checkbox"
            checked={task.completed}
            onChange={() => toggleTask(task.id)}
            className="mt-1 h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded cursor-pointer"
          />
          <div className="flex-1">
            <h3 className={`font-semibold ${
              task.completed 
                ? 'line-through text-gray-500' 
                : taskIsOverdue 
                  ? 'text-red-700' 
                  : 'text-gray-800'
            }`}>
              {task.title}
            </h3>
            <div className="flex items-center gap-2 mt-1">
              <p className={`text-sm ${
                task.completed 
                  ? 'text-gray-400' 
                  : taskIsOverdue 
                    ? 'text-red-600 font-medium' 
                    : 'text-gray-500'
              }`}>
                {formatDate(task.date)}
                {taskIsOverdue && ' (Overdue)'}
              </p>
              <PriorityBadge level={task.priority} completed={task.completed} />
            </div>
          </div>
        </div>
        
        <div className="flex items-center gap-2 ml-3">
          {!task.completed && (
            <button
              onClick={() => setIsEditing(true)}
              className="text-blue-600 hover:text-blue-800 text-sm font-medium transition-colors"
              title="Edit task"
            >
              Edit
            </button>
          )}
          <button
            onClick={() => {
              if (window.confirm('Are you sure you want to delete this task?')) {
                removeTask(task.id);
              }
            }}
            className="text-red-600 hover:text-red-800 text-sm font-medium transition-colors"
            title="Delete task"
          >
            Delete
          </button>
        </div>
      </div>
    </div>
  );
};

export default TaskCard;