import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ProjectMemberFormComponent } from './project-member-form.component';

describe('ProjectMemberFormComponent', () => {
  let component: ProjectMemberFormComponent;
  let fixture: ComponentFixture<ProjectMemberFormComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [ProjectMemberFormComponent],
    });
    fixture = TestBed.createComponent(ProjectMemberFormComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
