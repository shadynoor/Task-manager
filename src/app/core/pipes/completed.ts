import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'completedDate',
  standalone: true,
})
export class CompletedDatePipe implements PipeTransform {
  /**
   * Computes a human-friendly label for when a task was completed.
   * @param value Completed date as Date or ISO string
   * @returns Label like 'Completed today', 'Completed yesterday', or 'Completed X days ago'
   */
  transform(value: Date | string | null | undefined): string {
    if (!value) return '';

    const completedDate = new Date(value);
    const today = new Date();

    // Remove time
    completedDate.setHours(0, 0, 0, 0);
    today.setHours(0, 0, 0, 0);

    const diffTime = today.getTime() - completedDate.getTime();
    const diffDays = Math.floor(diffTime / (1000 * 60 * 60 * 24));

    if (diffDays <= 0) {
      return 'Completed today';
    }

    if (diffDays === 1) {
      return 'Completed yesterday';
    }

    return `Completed ${diffDays} days ago`;
  }
}
