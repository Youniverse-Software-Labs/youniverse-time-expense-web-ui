import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ProjectMemberCreateComponent } from './project-member-create.component';
import { provideMockStore } from '@ngrx/store/testing';

describe('ProjectMemberCreateComponent', () => {
  let component: ProjectMemberCreateComponent;
  let fixture: ComponentFixture<ProjectMemberCreateComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [ProjectMemberCreateComponent],
      providers: [provideMockStore()],
    });
    fixture = TestBed.createComponent(ProjectMemberCreateComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
