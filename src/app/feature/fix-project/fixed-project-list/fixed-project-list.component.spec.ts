import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FixedProjectListComponent } from './fixed-project-list.component';
import { FixedProjectStore } from '../../../store/fixed-project-store/fixed-project.store';
import { provideRouter } from '@angular/router';

describe('FixedProjectListComponent', () => {
  let component: FixedProjectListComponent;
  let fixture: ComponentFixture<FixedProjectListComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [FixedProjectListComponent],
      providers: [
        provideRouter([]),
        {
          provide: FixedProjectStore,
          useValue: {
            entities: jest.fn(),
          },
        },
      ],
    });
    fixture = TestBed.createComponent(FixedProjectListComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
