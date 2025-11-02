import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SubProjectCreateComponent } from './sub-project-create.component';
import { RouterTestingModule } from '@angular/router/testing';
import { provideMockStore } from '@ngrx/store/testing';

describe('SubProjectCreateComponent', () => {
  let component: SubProjectCreateComponent;
  let fixture: ComponentFixture<SubProjectCreateComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [RouterTestingModule, SubProjectCreateComponent],
      providers: [provideMockStore()],
    });
    fixture = TestBed.createComponent(SubProjectCreateComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
