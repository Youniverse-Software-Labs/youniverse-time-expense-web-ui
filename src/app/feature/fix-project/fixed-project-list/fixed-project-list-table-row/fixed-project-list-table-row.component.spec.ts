import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FixedProjectListTableRowComponent } from './fixed-project-list-table-row.component';
import { provideRouter } from '@angular/router';
import { FixedProject } from '../../../../core/models/fixed-project';

describe('FixedProjectListTableRowComponent', () => {
  let component: FixedProjectListTableRowComponent;
  let fixture: ComponentFixture<FixedProjectListTableRowComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [FixedProjectListTableRowComponent],
      providers: [provideRouter([])],
    });
    fixture = TestBed.createComponent(FixedProjectListTableRowComponent);
    component = fixture.componentInstance;
    component.fixedProject = {
      id: 'foo',
    } as FixedProject;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
