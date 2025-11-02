import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ProjectMemberListComponent } from './project-member-list.component';
import { ProjectMemberStoreService } from '../../../store/project-member-store/project-member-store.service';
import { provideMockStore } from '@ngrx/store/testing';

describe('ProjectMemberListComponent', () => {
  let component: ProjectMemberListComponent;
  let fixture: ComponentFixture<ProjectMemberListComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [ProjectMemberListComponent],
      providers: [
        {
          provide: ProjectMemberStoreService,
          useValue: {},
        },
        provideMockStore(),
      ],
    });
    fixture = TestBed.createComponent(ProjectMemberListComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
