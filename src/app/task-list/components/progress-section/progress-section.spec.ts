import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ProgressSection } from './progress-section';

describe('ProgressSection', () => {
  let component: ProgressSection;
  let fixture: ComponentFixture<ProgressSection>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ProgressSection],
    }).compileComponents();

    fixture = TestBed.createComponent(ProgressSection);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
