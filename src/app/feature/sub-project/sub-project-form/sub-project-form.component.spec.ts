import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SubProjectFormComponent } from './sub-project-form.component';

describe('CustomerFormComponent', () => {
  let component: SubProjectFormComponent;
  let fixture: ComponentFixture<SubProjectFormComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [SubProjectFormComponent],
    });
    fixture = TestBed.createComponent(SubProjectFormComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
