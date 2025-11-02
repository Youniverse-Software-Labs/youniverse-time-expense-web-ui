import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SubProjectEditComponent } from './sub-project-edit.component';
import { RouterTestingModule } from '@angular/router/testing';
import { provideMockStore } from '@ngrx/store/testing';

describe('SubProjectEditComponent', () => {
  let component: SubProjectEditComponent;
  let fixture: ComponentFixture<SubProjectEditComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [RouterTestingModule, SubProjectEditComponent],
      providers: [provideMockStore()],
    });
    fixture = TestBed.createComponent(SubProjectEditComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
