import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SubProjectListComponent } from './sub-project-list.component';
import { SubProjectStoreService } from '../../../store/sub-project-store/sub-project-store.service';
import { provideMockStore } from '@ngrx/store/testing';
import { RouterTestingModule } from '@angular/router/testing';

describe('CustomerListComponent', () => {
  let component: SubProjectListComponent;
  let fixture: ComponentFixture<SubProjectListComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [SubProjectListComponent, RouterTestingModule],
      providers: [
        {
          provide: SubProjectStoreService,
          useValue: {},
        },
        provideMockStore(),
      ],
    });
    fixture = TestBed.createComponent(SubProjectListComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
