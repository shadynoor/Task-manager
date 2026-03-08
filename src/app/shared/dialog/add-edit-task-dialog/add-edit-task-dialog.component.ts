import { CommonModule, KeyValuePipe } from '@angular/common';
import { Component, inject } from '@angular/core';
import {
  FormBuilder,
  FormControl,
  FormGroup,
  FormsModule,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MAT_DIALOG_DATA, MatDialogModule, MatDialogRef } from '@angular/material/dialog';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { AddEditTaskDialogModel } from './add-edit-task.model';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { provideNativeDateAdapter } from '@angular/material/core';
import { MatIconModule } from '@angular/material/icon';
import { Assignee } from '../../../core/models/models';

const modules = [
  CommonModule,
  ReactiveFormsModule,
  MatDialogModule,
  MatButtonModule,
  MatFormFieldModule,
  MatInputModule,
  MatSelectModule,
  MatDatepickerModule,
  MatIconModule,
];

export interface AddEditTaskFormModel {
  title: FormControl<string | null>;
  details: FormControl<string | null>;
  status: FormControl<any | null>;
}

/**
 * Add or edit task dialog component
 */
@Component({
  selector: 'app-add-edit-task-dialog',
  standalone: true,
  imports: [...modules],
  providers: [provideNativeDateAdapter()],
  templateUrl: './add-edit-task-dialog.component.html',
  styleUrl: './add-edit-task-dialog.component.scss',
})
export class AddEditTaskDialogComponent {
  readonly dialogRef = inject(MatDialogRef<AddEditTaskDialogComponent>);
  readonly data = inject<AddEditTaskDialogModel>(MAT_DIALOG_DATA);

  public addEditTaskForm!: FormGroup<any>;

  constructor(private _fb: FormBuilder) {
    this.addEditTaskForm = this._fb.group({
      id: new FormControl<string | null>(null),
      title: new FormControl<string | null>(null, Validators.required),
      description: new FormControl<string | null>(null, Validators.required),
      status: new FormControl<string | null>(null, Validators.required),
      priority: new FormControl<string | null>(null, Validators.required),
      dueDate: new FormControl<string | null>(null, Validators.required),
      assignee: new FormControl<Assignee | null>(null, Validators.required),
      tags: new FormControl<string[] | null>(null, Validators.required),
      createdAt: new FormControl<Date | null>(null, Validators.required),
      updatedAt: new FormControl<string | null>(null, Validators.required),
    });

    if (!this.data.isCreateMode) {
      const status: string = `${this.data?.task?.status}`;
      this.addEditTaskForm.patchValue({
        ...this.data.task,
        status,
        assignee: this.data.task.assignee.name,
      });
    }
  }

  /**
   * Submits the form and closes the dialog with the new/updated task.
   * Normalizes a few fields (assignee, tags, dates) to match the expected model.
   * When editing, preserves the original task id.
   */
  public addEditTask(): void {
    const modifiedForm = { ...this.addEditTaskForm.value };
    modifiedForm.assignee = {
      id: 'user-001',
      name: 'John Doe',
      avatar: 'JD',
      email: 'john.doe@company.com',
    };
    modifiedForm.tags = ['Design'];
    modifiedForm.createdAt = new Date().toLocaleDateString('fr-CA', {
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
    });
    modifiedForm.updatedAt = new Date().toLocaleDateString('fr-CA', {
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
    });
    if (this.addEditTaskForm.controls['dueDate'].touched)
      modifiedForm.dueDate = modifiedForm.dueDate.toLocaleDateString('fr-CA', {
        year: 'numeric',
        month: '2-digit',
        day: '2-digit',
      });

    if (this.addEditTaskForm.valid) {
      this.dialogRef.close(
        this.data.isCreateMode ? modifiedForm : { ...modifiedForm, id: this.data.task?.id },
      );
    }
  }
}
