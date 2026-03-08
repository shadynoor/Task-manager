import { CompletedDatePipe } from './completed';

describe('CompletedDatePipe', () => {
  const pipe = new CompletedDatePipe();

  it('returns empty string for falsy value', () => {
    const result = pipe.transform(null);
    expect(result).toBe('');
  });

  it('returns "Completed today" for today', () => {
    const today = new Date();
    expect(pipe.transform(today)).toBe('Completed today');
  });

  it('returns "Completed yesterday" for yesterday', () => {
    const yesterday = new Date();
    yesterday.setDate(yesterday.getDate() - 1);
    expect(pipe.transform(yesterday)).toBe('Completed yesterday');
  });

  it('returns "Completed N days ago" for earlier dates', () => {
    const earlier = new Date();
    earlier.setDate(earlier.getDate() - 5);
    const result = pipe.transform(earlier);
    expect(result).toMatch(/Completed 5 days ago/);
  });
});
