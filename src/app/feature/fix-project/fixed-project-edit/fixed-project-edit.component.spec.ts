import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FixedProjectEditComponent } from './fixed-project-edit.component';
import { provideRouter } from '@angular/router';
import { FixedProjectStore } from '../../../store/fixed-project-store/fixed-project.store';

describe('FixedProjectEditComponent', () => {
  let component: FixedProjectEditComponent;
  let fixture: ComponentFixture<FixedProjectEditComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [FixedProjectEditComponent],
      providers: [
        provideRouter([]),
        {
          provide: FixedProjectStore,
          useValue: {
            active: jest.fn(),
          },
        },
      ],
    });
    fixture = TestBed.createComponent(FixedProjectEditComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
