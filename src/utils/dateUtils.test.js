import { 
  formatDate, 
  isSameDate, 
  isOverdue, 
  isToday, 
  isTomorrow 
} from './dateUtils';

describe('dateUtils', () => {
  // Mock Date to ensure consistent test results
  const mockDate = new Date('2024-01-15T10:00:00.000Z');
  
  beforeAll(() => {
    jest.useFakeTimers();
    jest.setSystemTime(mockDate);
  });

  afterAll(() => {
    jest.useRealTimers();
  });

  describe('formatDate', () => {
    it('should format date string correctly', () => {
      const dateString = '2024-01-15';
      const result = formatDate(dateString);
      expect(result).toBe('Jan 15, 2024');
    });

    it('should handle different date formats', () => {
      const dateString = '2024-12-25T00:00:00.000Z';
      const result = formatDate(dateString);
      expect(result).toBe('Dec 25, 2024');
    });

    it('should handle invalid date gracefully', () => {
      const dateString = 'invalid-date';
      const result = formatDate(dateString);
      expect(result).toBe('Invalid Date');
    });
  });

  describe('isSameDate', () => {
    it('should return true for same dates', () => {
      const date1 = '2024-01-15';
      const date2 = '2024-01-15T10:30:00.000Z';
      expect(isSameDate(date1, date2)).toBe(true);
    });

    it('should return false for different dates', () => {
      const date1 = '2024-01-15';
      const date2 = '2024-01-16';
      expect(isSameDate(date1, date2)).toBe(false);
    });

    it('should handle different time zones correctly', () => {
      const date1 = '2024-01-15T23:59:59.999Z';
      const date2 = '2024-01-15T00:00:00.000Z';
      expect(isSameDate(date1, date2)).toBe(true);
    });
  });

  describe('isOverdue', () => {
    it('should return true for past dates', () => {
      const pastDate = '2024-01-14';
      expect(isOverdue(pastDate)).toBe(true);
    });

    it('should return false for today', () => {
      const today = '2024-01-15';
      expect(isOverdue(today)).toBe(false);
    });

    it('should return false for future dates', () => {
      const futureDate = '2024-01-16';
      expect(isOverdue(futureDate)).toBe(false);
    });

    it('should handle time components correctly', () => {
      const pastDateTime = '2024-01-14T23:59:59.999Z';
      expect(isOverdue(pastDateTime)).toBe(true);
    });
  });

  describe('isToday', () => {
    it('should return true for today\'s date', () => {
      const today = '2024-01-15';
      expect(isToday(today)).toBe(true);
    });

    it('should return false for yesterday', () => {
      const yesterday = '2024-01-14';
      expect(isToday(yesterday)).toBe(false);
    });

    it('should return false for tomorrow', () => {
      const tomorrow = '2024-01-16';
      expect(isToday(tomorrow)).toBe(false);
    });

    it('should handle different time components for same date', () => {
      const todayWithTime = '2024-01-15T23:59:59.999Z';
      expect(isToday(todayWithTime)).toBe(true);
    });
  });

  describe('isTomorrow', () => {
    it('should return true for tomorrow\'s date', () => {
      const tomorrow = '2024-01-16';
      expect(isTomorrow(tomorrow)).toBe(true);
    });

    it('should return false for today', () => {
      const today = '2024-01-15';
      expect(isTomorrow(today)).toBe(false);
    });

    it('should return false for day after tomorrow', () => {
      const dayAfterTomorrow = '2024-01-17';
      expect(isTomorrow(dayAfterTomorrow)).toBe(false);
    });

    it('should handle different time components for tomorrow', () => {
      const tomorrowWithTime = '2024-01-16T12:30:00.000Z';
      expect(isTomorrow(tomorrowWithTime)).toBe(true);
    });
  });
});