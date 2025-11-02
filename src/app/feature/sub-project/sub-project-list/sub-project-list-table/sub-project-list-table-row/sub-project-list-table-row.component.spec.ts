import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SubProjectListTableRowComponent } from './sub-project-list-table-row.component';
import { provideMockStore } from '@ngrx/store/testing';
import { RouterTestingModule } from '@angular/router/testing';

describe('SubProjectListTableRowComponent', () => {
  let component: SubProjectListTableRowComponent;
  let fixture: ComponentFixture<SubProjectListTableRowComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [SubProjectListTableRowComponent, RouterTestingModule],
      providers: [provideMockStore()],
    });
    fixture = TestBed.createComponent(SubProjectListTableRowComponent);
    component = fixture.componentInstance;
    component.subProject = {
      id: 'id',
      name: 'foo',
      projectId: 'fooId',
      startDate: new Date().toString(),
      plannedMinutes: 5,
      blockOnOverBudget: false,
      projectMembers: [],
    };
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
