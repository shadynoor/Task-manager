import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'isOverdue',
  standalone: true,
})
export class IsOverduePipe implements PipeTransform {
  /**
   * Computes a human-friendly due date label or a style key.
   * When isStyle is true and the task is overdue, returns 'overDue' to style items.
   * @param value Due date as Date or ISO string
   * @param isStyle Whether to return a style key for overdue dates
   * @returns A label describing due state or a boolean/style key
   */
  transform(value: Date | string, isStyle: boolean = false): string | boolean {
    if (!value) return '';

    const dueDate = new Date(value);
    const today = new Date();

    // Remove time part
    today.setHours(0, 0, 0, 0);
    dueDate.setHours(0, 0, 0, 0);

    const diffTime = dueDate.getTime() - today.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

    if (diffDays === 0) {
      return 'Due today';
    }

    if (diffDays < 0) {
      if (isStyle) return 'overDue';
      return `Overdue by ${Math.abs(diffDays)} day${Math.abs(diffDays) > 1 ? 's' : ''}`;
    }

    return `Due in ${diffDays} day${diffDays > 1 ? 's' : ''}`;
  }
}
