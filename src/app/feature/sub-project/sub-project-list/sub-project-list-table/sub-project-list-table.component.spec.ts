import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SubProjectListTableComponent } from './sub-project-list-table.component';
import { FixedProjectHttpService } from '../../../../core/http-services/fixed-project-http.service';
import { provideRouter } from '@angular/router';
import { Project } from '../../../../core/model';
import { provideMockStore } from '@ngrx/store/testing';

describe('SubProjectListTableComponent', () => {
  let component: SubProjectListTableComponent;
  let fixture: ComponentFixture<SubProjectListTableComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [SubProjectListTableComponent],
      providers: [
        provideMockStore(),
        provideRouter([]),
        {
          provide: FixedProjectHttpService,
          useValue: {},
        },
      ],
    });
    fixture = TestBed.createComponent(SubProjectListTableComponent);
    component = fixture.componentInstance;
    component.project = {
      id: 'foo',
      subProjects: [
        {
          id: 'bar',
        },
      ],
    } as Project;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
