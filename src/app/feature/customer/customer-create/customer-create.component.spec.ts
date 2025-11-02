import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CustomerCreateComponent } from './customer-create.component';
import { CustomerStoreService } from '../../../store/customer-store/customer-store.service';

describe('CustomerCreateComponent', () => {
  let component: CustomerCreateComponent;
  let fixture: ComponentFixture<CustomerCreateComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [CustomerCreateComponent],
      providers: [
        {
          provide: CustomerStoreService,
          useValue: {},
        },
      ],
    });
    fixture = TestBed.createComponent(CustomerCreateComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
