import { ChangeDetectionStrategy, Component, input, output, signal } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatChipsModule } from '@angular/material/chips';

@Component({
  selector: 'app-list-header',
  imports: [MatChipsModule, MatButtonModule],
  templateUrl: './list-header.html',
  styleUrl: './list-header.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ListHeader {
  public addTask = output();
  public filters = input([]);
  public selectedFilterEmitter = output<string>();
  public selectedFilter = signal('All');

  /**
   * Updates the selected filter and emits it to the parent component.
   * @param filter Selected filter label
   */
  public updateFilter(filter: string): void {
    this.selectedFilterEmitter.emit(filter);
    this.selectedFilter.set(filter);
  }
  /**
   * Emits an event to request creating a new task.
   */
  public addTaskEmitter(): void {
    this.addTask.emit();
  }
}
