import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FixedProjectCreateComponent } from './fixed-project-create.component';
import { provideRouter } from '@angular/router';
import { FixedProjectStore } from '../../../store/fixed-project-store/fixed-project.store';

describe('FixedProjectCreateComponent', () => {
  let component: FixedProjectCreateComponent;
  let fixture: ComponentFixture<FixedProjectCreateComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [FixedProjectCreateComponent],
      providers: [
        provideRouter([]),
        {
          provide: FixedProjectStore,
          useValue: {},
        },
      ],
    });
    fixture = TestBed.createComponent(FixedProjectCreateComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
