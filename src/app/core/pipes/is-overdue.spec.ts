import { IsOverduePipe } from './is-overdue';

describe('IsOverduePipe', () => {
  const pipe = new IsOverduePipe();

  it('returns "Due today" when date is today', () => {
    const today = new Date();
    const result = pipe.transform(today);
    expect(result).toBe('Due today');
  });

  it('returns overdue label when past date and isStyle=false', () => {
    const past = new Date();
    past.setDate(past.getDate() - 3);
    const result = pipe.transform(past, false) as string;
    expect(result).toMatch(/Overdue by 3 day/);
  });

  it('returns "overDue" style key when past date and isStyle=true', () => {
    const past = new Date();
    past.setDate(past.getDate() - 1);
    const result = pipe.transform(past, true);
    expect(result).toBe('overDue');
  });

  it('returns future label when future date', () => {
    const future = new Date();
    future.setDate(future.getDate() + 2);
    const result = pipe.transform(future, false) as string;
    expect(result).toMatch(/Due in 2 day/);
  });
});
