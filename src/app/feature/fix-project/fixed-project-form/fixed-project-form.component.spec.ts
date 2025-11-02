import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FixedProjectFormComponent } from './fixed-project-form.component';

describe('FixedProjectFormComponent', () => {
  let component: FixedProjectFormComponent;
  let fixture: ComponentFixture<FixedProjectFormComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [FixedProjectFormComponent],
    });
    fixture = TestBed.createComponent(FixedProjectFormComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
