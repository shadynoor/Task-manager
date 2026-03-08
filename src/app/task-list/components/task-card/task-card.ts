import { ChangeDetectionStrategy, Component, input, output } from '@angular/core';
import { MatCardModule } from '@angular/material/card';
import { MatIcon } from '@angular/material/icon';
import { IsOverduePipe } from '../../../core/pipes/is-overdue';
import { CompletedDatePipe } from '../../../core/pipes/completed';
import { Task } from '../../../core/models/models';
import { CdkDrag } from '@angular/cdk/drag-drop';
import { MatMenuModule } from '@angular/material/menu';

@Component({
  selector: 'app-task-card',
  imports: [MatCardModule, MatIcon, IsOverduePipe, CompletedDatePipe, MatMenuModule],
  templateUrl: './task-card.html',
  styleUrl: './task-card.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class TaskCard {
  public task = input<Task>(null);
  public isCompletedCard = input(false);
  public editTask = output<Task>();
  public deleteTask = output<Task>();

  /**
   * Emits the current task for edit handling in the parent.
   */
  public edit() {
    this.editTask.emit(this.task());
  }
  /**
   * Emits the current task for delete handling in the parent.
   */
  public delete() {
    this.deleteTask.emit(this.task());
  }
}
