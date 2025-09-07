export const formatDate = (dateString) => {
  const date = new Date(dateString);
  return date.toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
};

export const isSameDate = (date1, date2) => {
  return new Date(date1).toDateString() === new Date(date2).toDateString();
};

export const isOverdue = (dateString) => {
  const taskDate = new Date(dateString);
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  taskDate.setHours(0, 0, 0, 0);
  return taskDate < today;
};

export const isToday = (dateString) => {
  const taskDate = new Date(dateString);
  const today = new Date();
  return isSameDate(taskDate, today);
};

export const isTomorrow = (dateString) => {
  const taskDate = new Date(dateString);
  const tomorrow = new Date();
  tomorrow.setDate(tomorrow.getDate() + 1);
  return isSameDate(taskDate, tomorrow);
};