import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TaskCard } from './task-card';

describe('TaskCard', () => {
  let component: TaskCard;
  let fixture: ComponentFixture<TaskCard>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TaskCard],
    }).compileComponents();

    fixture = TestBed.createComponent(TaskCard);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('emits editTask when edit is called', () => {
    const spy = vi.spyOn(component.editTask, 'emit');
    component.edit();
    expect(spy).toHaveBeenCalled();
  });

  it('emits deleteTask when delete is called', () => {
    const spy = vi.spyOn(component.deleteTask, 'emit');
    component.delete();
    expect(spy).toHaveBeenCalled();
  });
});
