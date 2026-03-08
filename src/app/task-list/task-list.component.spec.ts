import { ComponentFixture, TestBed } from '@angular/core/testing';
import { TaskListComponent } from './task-list.component';
import { HttpClientTestingModule } from '@angular/common/http/testing';
import { MatDialogModule } from '@angular/material/dialog';

describe('TaskListComponent', () => {
  let component: TaskListComponent;
  let fixture: ComponentFixture<TaskListComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TaskListComponent, HttpClientTestingModule, MatDialogModule],
    }).compileComponents();

    fixture = TestBed.createComponent(TaskListComponent);
    component = fixture.componentInstance;
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('updates selectedFilter when updateSelectedFilter is called', () => {
    component.updateSelectedFilter('To Do');
    expect(component.selectedFilter()).toBe('To Do');
  });

  it('drop reorders items within the same container', () => {
    const data = ['a', 'b', 'c'];
    const event: any = {
      previousContainer: { data },
      container: { data },
      previousIndex: 0,
      currentIndex: 2,
    };
    component.drop(event);
    expect(data).toEqual(['b', 'c', 'a']);
  });
});
