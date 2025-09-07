import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import '@testing-library/jest-dom';
import TaskCard from './TaskCard';
import { TaskContext } from '../context/TaskContext';

// Mock the TaskContext to provide mock functions
const mockRemoveTask = jest.fn();
const mockToggleTask = jest.fn();
const mockUpdateTask = jest.fn();

const renderWithTaskContext = (ui, { providerProps, ...renderOptions }) => {
  return render(
    <TaskContext.Provider value={providerProps}>
      {ui}
    </TaskContext.Provider>,
    renderOptions
  );
};

describe('TaskCard', () => {
  const mockTask = {
    id: '1',
    title: 'Test Task',
    date: '2025-09-10',
    priority: 'Medium',
    completed: false,
  };

  const providerProps = {
    removeTask: mockRemoveTask,
    toggleTask: mockToggleTask,
    updateTask: mockUpdateTask,
  };

  beforeEach(() => {
    jest.clearAllMocks();
    // Mock window.confirm for delete functionality
    jest.spyOn(window, 'confirm').mockReturnValue(true);
  });

  afterEach(() => {
    window.confirm.mockRestore();
  });

  test('renders task details correctly', () => {
    renderWithTaskContext(<TaskCard task={mockTask} />, { providerProps });

    expect(screen.getByText('Test Task')).toBeInTheDocument();
    expect(screen.getByText('Sep 10, 2025')).toBeInTheDocument();
    expect(screen.getByText('Medium')).toBeInTheDocument();
    expect(screen.getByRole('checkbox')).not.toBeChecked();
  });

  test('calls toggleTask when checkbox is clicked', () => {
    renderWithTaskContext(<TaskCard task={mockTask} />, { providerProps });

    fireEvent.click(screen.getByRole('checkbox'));
    expect(mockToggleTask).toHaveBeenCalledTimes(1);
    expect(mockToggleTask).toHaveBeenCalledWith('1');
  });

  test('calls removeTask when delete button is clicked and confirmed', () => {
    renderWithTaskContext(<TaskCard task={mockTask} />, { providerProps });

    fireEvent.click(screen.getByTitle('Delete task'));
    expect(window.confirm).toHaveBeenCalledTimes(1);
    expect(mockRemoveTask).toHaveBeenCalledTimes(1);
    expect(mockRemoveTask).toHaveBeenCalledWith('1');
  });

  test('does not call removeTask when delete button is clicked and not confirmed', () => {
    window.confirm.mockReturnValue(false);
    renderWithTaskContext(<TaskCard task={mockTask} />, { providerProps });

    fireEvent.click(screen.getByTitle('Delete task'));
    expect(window.confirm).toHaveBeenCalledTimes(1);
    expect(mockRemoveTask).not.toHaveBeenCalled();
  });

  test('enters edit mode when Edit button is clicked', () => {
    renderWithTaskContext(<TaskCard task={mockTask} />, { providerProps });

    fireEvent.click(screen.getByTitle('Edit task'));

    expect(screen.getByDisplayValue('Test Task')).toBeInTheDocument();
    expect(screen.getByDisplayValue('2025-09-10')).toBeInTheDocument();
    expect(screen.getByDisplayValue('Medium')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Save' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Cancel' })).toBeInTheDocument();
  });

  test('saves edited task when Save button is clicked', () => {
    renderWithTaskContext(<TaskCard task={mockTask} />, { providerProps });

    fireEvent.click(screen.getByTitle('Edit task'));

    const titleInput = screen.getByDisplayValue('Test Task');
    fireEvent.change(titleInput, { target: { value: 'Updated Task' } });

    fireEvent.click(screen.getByRole('button', { name: 'Save' }));

    expect(mockUpdateTask).toHaveBeenCalledTimes(1);
    expect(mockUpdateTask).toHaveBeenCalledWith('1', {
      title: 'Updated Task',
      date: '2025-09-10',
      priority: 'Medium',
    });
    expect(screen.queryByDisplayValue('Updated Task')).not.toBeInTheDocument(); // Should exit edit mode
    expect(screen.getByText('Edit')).toBeInTheDocument(); // Edit button should reappear
  });

  test('cancels editing when Cancel button is clicked', () => {
    renderWithTaskContext(<TaskCard task={mockTask} />, { providerProps });

    fireEvent.click(screen.getByTitle('Edit task'));

    const titleInput = screen.getByDisplayValue('Test Task');
    fireEvent.change(titleInput, { target: { value: 'Unsaved Change' } });

    fireEvent.click(screen.getByRole('button', { name: 'Cancel' }));

    expect(mockUpdateTask).not.toHaveBeenCalled();
    expect(screen.queryByDisplayValue('Unsaved Change')).not.toBeInTheDocument(); // Should exit edit mode
    expect(screen.getByText('Edit')).toBeInTheDocument(); // Edit button should reappear
    expect(screen.getByText('Test Task')).toBeInTheDocument(); // Original title should be displayed
  });

  test('shows alert if title is empty on save', () => {
    const mockAlert = jest.spyOn(window, 'alert').mockImplementation(() => {});
    renderWithTaskContext(<TaskCard task={mockTask} />, { providerProps });

    fireEvent.click(screen.getByTitle('Edit task'));

    const titleInput = screen.getByDisplayValue('Test Task');
    fireEvent.change(titleInput, { target: { value: '' } });

    fireEvent.click(screen.getByRole('button', { name: 'Save' }));

    expect(mockAlert).toHaveBeenCalledWith('Task title cannot be empty');
    expect(mockUpdateTask).not.toHaveBeenCalled();
    expect(screen.getByRole('button', { name: 'Save' })).toBeInTheDocument(); // Should remain in edit mode
    mockAlert.mockRestore();
  });

  test('task is marked as overdue', () => {
    const overdueTask = { ...mockTask, date: '2020-01-01', completed: false };
    renderWithTaskContext(<TaskCard task={overdueTask} />, { providerProps });

    expect(screen.getByText('Jan 1, 2020 (Overdue)')).toBeInTheDocument();
    expect(screen.getByText('Jan 1, 2020 (Overdue)')).toHaveClass('text-red-600');
  });

  test('task is marked as completed', () => {
    const completedTask = { ...mockTask, completed: true };
    renderWithTaskContext(<TaskCard task={completedTask} />, { providerProps });

    expect(screen.getByText('Test Task')).toHaveClass('line-through');
    expect(screen.getByText('Sep 10, 2025')).toHaveClass('text-gray-400');
    expect(screen.queryByTitle('Edit task')).not.toBeInTheDocument();
  });
});
