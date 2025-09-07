import React from 'react';
import { render, screen, act, renderHook } from '@testing-library/react';
import { TaskProvider, useTasks } from './TaskContext';

// Mock localStorage
const localStorageMock = {
  getItem: jest.fn(),
  setItem: jest.fn(),
  removeItem: jest.fn(),
  clear: jest.fn(),
};
global.localStorage = localStorageMock;

describe('TaskContext', () => {
  beforeEach(() => {
    localStorageMock.getItem.mockClear();
    localStorageMock.setItem.mockClear();
    jest.useFakeTimers();
    jest.setSystemTime(new Date('2024-01-15T10:00:00.000Z'));
  });

  afterEach(() => {
    jest.useRealTimers();
  });

  const renderWithProvider = (children) => {
    return render(<TaskProvider>{children}</TaskProvider>);
  };

  const TestComponent = () => {
    const context = useTasks();
    return (
      <div>
        <span data-testid="task-count">{context.tasks.length}</span>
        <span data-testid="filter-priority">{context.filters.priority}</span>
        <span data-testid="filter-status">{context.filters.status}</span>
      </div>
    );
  };

  describe('TaskProvider initialization', () => {
    it('should initialize with default task when localStorage is empty', () => {
      localStorageMock.getItem.mockReturnValue(null);
      
      renderWithProvider(<TestComponent />);
      
      expect(screen.getByTestId('task-count')).toHaveTextContent('1');
      expect(localStorageMock.getItem).toHaveBeenCalledWith('todoTasks');
    });

    it('should initialize with saved tasks from localStorage', () => {
      const savedTasks = [
        { id: 1, title: 'Task 1', completed: false },
        { id: 2, title: 'Task 2', completed: true }
      ];
      localStorageMock.getItem.mockReturnValue(JSON.stringify(savedTasks));
      
      renderWithProvider(<TestComponent />);
      
      expect(screen.getByTestId('task-count')).toHaveTextContent('2');
    });

    it('should initialize with default filters', () => {
      localStorageMock.getItem.mockReturnValue(null);
      
      renderWithProvider(<TestComponent />);
      
      expect(screen.getByTestId('filter-priority')).toHaveTextContent('All');
      expect(screen.getByTestId('filter-status')).toHaveTextContent('All');
    });
  });

  describe('Task operations', () => {
    it('should add a new task', () => {
      const { result } = renderHook(() => useTasks(), {
        wrapper: TaskProvider,
      });

      const newTask = {
        title: 'New Task',
        date: '2024-01-16',
        priority: 'High'
      };

      act(() => {
        result.current.addTask(newTask);
      });

      expect(result.current.tasks).toHaveLength(2); // 1 default + 1 new
      const addedTask = result.current.tasks.find(task => task.title === 'New Task');
      expect(addedTask).toBeDefined();
      expect(addedTask.completed).toBe(false);
      expect(addedTask.id).toBeDefined();
      expect(addedTask.createdAt).toBeDefined();
    });

    it('should remove a task', () => {
      const { result } = renderHook(() => useTasks(), {
        wrapper: TaskProvider,
      });

      const taskId = result.current.tasks[0].id;

      act(() => {
        result.current.removeTask(taskId);
      });

      expect(result.current.tasks).toHaveLength(0);
    });

    it('should toggle task completion', () => {
      const { result } = renderHook(() => useTasks(), {
        wrapper: TaskProvider,
      });

      const taskId = result.current.tasks[0].id;
      const initialCompleted = result.current.tasks[0].completed;

      act(() => {
        result.current.toggleTask(taskId);
      });

      const updatedTask = result.current.tasks.find(task => task.id === taskId);
      expect(updatedTask.completed).toBe(!initialCompleted);
    });

    it('should update a task', () => {
      const { result } = renderHook(() => useTasks(), {
        wrapper: TaskProvider,
      });

      const taskId = result.current.tasks[0].id;
      const updates = {
        title: 'Updated Task',
        priority: 'Low'
      };

      act(() => {
        result.current.updateTask(taskId, updates);
      });

      const updatedTask = result.current.tasks.find(task => task.id === taskId);
      expect(updatedTask.title).toBe('Updated Task');
      expect(updatedTask.priority).toBe('Low');
    });

    it('should clear completed tasks', () => {
      const { result } = renderHook(() => useTasks(), {
        wrapper: TaskProvider,
      });

      // Add some tasks and mark some as completed
      act(() => {
        result.current.addTask({ title: 'Task 1', date: '2024-01-16', priority: 'High' });
        result.current.addTask({ title: 'Task 2', date: '2024-01-17', priority: 'Medium' });
      });

      // Toggle some tasks to completed
      act(() => {
        result.current.toggleTask(result.current.tasks[0].id);
        result.current.toggleTask(result.current.tasks[1].id);
      });

      const completedCount = result.current.tasks.filter(task => task.completed).length;
      expect(completedCount).toBeGreaterThan(0);

      act(() => {
        result.current.clearCompleted();
      });

      const remainingCompleted = result.current.tasks.filter(task => task.completed).length;
      expect(remainingCompleted).toBe(0);
    });
  });

  describe('Filter operations', () => {
    it('should update filters', () => {
      const { result } = renderHook(() => useTasks(), {
        wrapper: TaskProvider,
      });

      const newFilters = {
        priority: 'High',
        status: 'Completed'
      };

      act(() => {
        result.current.updateFilters(newFilters);
      });

      expect(result.current.filters.priority).toBe('High');
      expect(result.current.filters.status).toBe('Completed');
      expect(result.current.filters.date).toBeNull(); // Should preserve existing values
    });

    it('should partially update filters', () => {
      const { result } = renderHook(() => useTasks(), {
        wrapper: TaskProvider,
      });

      act(() => {
        result.current.updateFilters({ priority: 'Medium' });
      });

      expect(result.current.filters.priority).toBe('Medium');
      expect(result.current.filters.status).toBe('All'); // Should keep original value
    });
  });

  describe('localStorage integration', () => {
    it('should save tasks to localStorage when tasks change', () => {
      const { result } = renderHook(() => useTasks(), {
        wrapper: TaskProvider,
      });

      const newTask = {
        title: 'Test Task',
        date: '2024-01-16',
        priority: 'High'
      };

      act(() => {
        result.current.addTask(newTask);
      });

      expect(localStorageMock.setItem).toHaveBeenCalledWith(
        'todoTasks',
        expect.stringContaining('Test Task')
      );
    });
  });

  describe('Error handling', () => {
    it('should handle invalid localStorage data gracefully', () => {
      localStorageMock.getItem.mockReturnValue('invalid-json');
      
      // Should not throw an error and fall back to default task
      expect(() => {
        renderWithProvider(<TestComponent />);
      }).not.toThrow();
    });
  });
});