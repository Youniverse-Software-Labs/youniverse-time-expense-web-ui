import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ProjectMemberEditComponent } from './project-member-edit.component';
import { RouterTestingModule } from '@angular/router/testing';
import { provideMockStore } from '@ngrx/store/testing';

describe('ProjectMemberEditComponent', () => {
  let component: ProjectMemberEditComponent;
  let fixture: ComponentFixture<ProjectMemberEditComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [ProjectMemberEditComponent, RouterTestingModule],
      providers: [provideMockStore()],
    });
    fixture = TestBed.createComponent(ProjectMemberEditComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
