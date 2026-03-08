import {
  CdkDrag,
  CdkDragDrop,
  CdkDropList,
  CdkDropListGroup,
  moveItemInArray,
  transferArrayItem,
} from '@angular/cdk/drag-drop';
import { ChangeDetectionStrategy, Component, inject, OnInit, signal } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatDialog } from '@angular/material/dialog';
import { MatIconModule } from '@angular/material/icon';
import { TaskService } from '../core/services/task.service';
import { ConfirmDialogComponent } from '../shared/dialog/confirm-dialog/confirm-dialog.component';
import { ConfirmDialogModel } from '../shared/dialog/confirm-dialog/confirm-dialog.model';
import { AddEditTaskDialogComponent } from '../shared/dialog/add-edit-task-dialog/add-edit-task-dialog.component';
import { AddEditTaskDialogModel } from '../shared/dialog/add-edit-task-dialog/add-edit-task.model';
import { Statistic, Task, TasksFilterEnum, TaskStatusEnum } from '../core/models/models';
import { MatChipsModule } from '@angular/material/chips';
import { IsOverduePipe } from '../core/pipes/is-overdue';
import { CompletedDatePipe } from '../core/pipes/completed';
import { TaskCard } from './components/task-card/task-card';
import { ListHeader } from './components/list-header/list-header';
import { ProgressSection } from './components/progress-section/progress-section';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { find, take } from 'rxjs';

const modules = [MatCardModule, MatButtonModule, MatIconModule, MatChipsModule];
const pipes = [IsOverduePipe];

/**
 * Task board list component.
 * Manages tasks by status, handles drag & drop, filtering, and dialog actions.
 */
@Component({
  selector: 'app-task-list',
  templateUrl: './task-list.component.html',
  styleUrl: './task-list.component.scss',
  standalone: true,
  imports: [
    CdkDrag,
    CdkDropList,
    CdkDropListGroup,
    ...modules,
    ...pipes,
    TaskCard,
    ListHeader,
    ProgressSection,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class TaskListComponent implements OnInit {
  // #region signals
  public isLoading = signal(true);
  public todoTasks = signal<Task[]>([]);
  public inProgressTasks = signal<Task[]>([]);
  public completedTasks = signal<Task[]>([]);
  public filters = signal<string[]>([]);
  public statistics = signal<Statistic[]>([]);
  public selectedFilter = signal<string>('All');
  public TasksFilterEnum = TasksFilterEnum;
  // #endregion signals

  // #region injects
  private readonly _dialog = inject(MatDialog);
  private readonly _taskService = inject(TaskService);
  // #endregion injects

  // #region life cycle hooks
  ngOnInit(): void {
    this.getTasks();
    this.getStatistics();
  }
  // #endregion life cycle hooks

  /**
   * Handles drag & drop events to reorder or move tasks between lists.
   * When the drop occurs in the same container, items are re-ordered.
   * Otherwise the item is transferred to the target list.
   * @param event Drag-and-drop event from CDK
   */
  public drop(event: CdkDragDrop<any[]>): void {
    if (event.previousContainer === event.container) {
      moveItemInArray(event.container.data, event.previousIndex, event.currentIndex);
    } else {
      transferArrayItem(
        event.previousContainer.data,
        event.container.data,
        event.previousIndex,
        event.currentIndex,
      );
    }
  }

  /**
   * Updates the active filter used to display subsets of tasks.
   * @param event Selected filter label
   */
  public updateSelectedFilter(event: string) {
    this.selectedFilter.set(event);
    console.log(this.selectedFilter());
  }

  /**
   * Loads tasks and initializes the board columns and available filters.
   */
  public getTasks(): void {
    this._taskService
      .getTasks()
      .pipe(take(1))
      .subscribe((res) => {
        this.filters.set([
          TasksFilterEnum.ALL,
          TasksFilterEnum.TODO,
          TasksFilterEnum.IN_PROGRESS,
          TasksFilterEnum.DONE,
        ]);
        this.isLoading.set(false);
        this.todoTasks.set(res.tasks.filter((task) => task.status === TaskStatusEnum.TODO));
        this.inProgressTasks.set(
          res.tasks.filter((task) => task.status === TaskStatusEnum.IN_PROGRESS),
        );
        this.completedTasks.set(res.tasks.filter((task) => task.status === TaskStatusEnum.DONE));
      });
  }

  /**
   * Loads statistics for the progress section.
   */
  public getStatistics(): void {
    this._taskService
      .getStatistics()
      .pipe(take(1))
      .subscribe((response) => {
        this.statistics.set(response.statistics);
      });
  }
  /**
   * Opens the Add Task dialog and appends the created task
   * to the correct status column when the dialog closes.
   */
  public addTask(): void {
    const dialogData: AddEditTaskDialogModel = {
      isCreateMode: true,
    };

    const dialogRef = this._dialog.open(AddEditTaskDialogComponent, {
      data: dialogData,
    });

    dialogRef
      .afterClosed()
      .pipe(take(1))
      .subscribe((taskDetails) => {
        if (taskDetails) {
          if (taskDetails.status === TaskStatusEnum.TODO) {
            this.todoTasks.set([taskDetails, ...this.todoTasks()]);
          }
          if (taskDetails.status === TaskStatusEnum.IN_PROGRESS) {
            this.inProgressTasks.set([taskDetails, ...this.inProgressTasks()]);
          }
          if (taskDetails.status === TaskStatusEnum.DONE) {
            this.completedTasks.set([taskDetails, ...this.completedTasks()]);
          }
        }
      });
  }

  /**
   * Opens a confirmation dialog and deletes a task if confirmed.
   * @param taskDetails Task to delete
   * @param index Unused index of the task in the list
   */
  public deleteTask(taskDetails: Task, index: number): void {
    const dialogData: ConfirmDialogModel = {
      title: 'Are you sure?',
      content: `Do you want to delete task - ${taskDetails.title}`,
      yesButtonLabel: 'Delete',
      cancelButtonLabel: 'Cancel',
    };
    const dialogRef = this._dialog.open(ConfirmDialogComponent, {
      data: dialogData,
    });
    dialogRef
      .afterClosed()
      .pipe(take(1))
      .subscribe((confirmed) => {
        if (confirmed) {
          this.deleteTaskHandling(taskDetails);
        }
      });
  }

  /**
   * Removes the provided task from its corresponding list based on status.
   * @param taskDetails Task to remove
   */
  private deleteTaskHandling(taskDetails: Task): void {
    if (taskDetails.status === TaskStatusEnum.TODO) {
      this.todoTasks.update((values) => {
        return values.filter((task) => task.id !== taskDetails.id);
      });
    }
    if (taskDetails.status === TaskStatusEnum.IN_PROGRESS) {
      this.inProgressTasks.update((values) => {
        return values.filter((task) => task.id !== taskDetails.id);
      });
    }
    if (taskDetails.status === TaskStatusEnum.DONE) {
      this.completedTasks.update((values) => {
        return values.filter((task) => task.id !== taskDetails.id);
      });
    }
  }

  /**
   * Opens the Edit Task dialog and updates the task in the corresponding list
   * when the dialog closes.
   * @param task Task to edit
   */
  public editTask(task: any): void {
    const dialogData: AddEditTaskDialogModel = {
      isCreateMode: false,
      task,
    };

    const dialogRef = this._dialog.open(AddEditTaskDialogComponent, {
      data: dialogData,
    });

    dialogRef
      .afterClosed()
      .pipe(take(1))
      .subscribe((taskDetails) => {
        this.editTaskHandling(taskDetails);
      });
  }

  /**
   * Updates the task in-place for the appropriate list based on status.
   * @param taskDetails Updated task returned from the dialog
   */
  private editTaskHandling(taskDetails): void {
    if (taskDetails.status === TaskStatusEnum.TODO) {
      const findIndex = this.todoTasks().findIndex((task) => taskDetails.id == task.id);
      let newArray = this.todoTasks();
      newArray[findIndex] = taskDetails;
      this.todoTasks.set([...newArray]);
    }
    if (taskDetails.status === TaskStatusEnum.IN_PROGRESS) {
      this.inProgressTasks.set([taskDetails, ...this.inProgressTasks()]);
      const findIndex = this.inProgressTasks().findIndex((task) => taskDetails.id == task.id);
      let newArray = this.inProgressTasks();
      newArray[findIndex] = taskDetails;
      this.inProgressTasks.set([...newArray]);
    }
    if (taskDetails.status === TaskStatusEnum.DONE) {
      const findIndex = this.completedTasks().findIndex((task) => taskDetails.id == task.id);
      let newArray = this.completedTasks();
      newArray[findIndex] = taskDetails;
      this.completedTasks.set([...newArray]);
    }
  }
}
