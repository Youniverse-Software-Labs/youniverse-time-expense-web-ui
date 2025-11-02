import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BillingItemsViewComponent } from './billing-items-view.component';

describe('BillingItemsViewComponent', () => {
  let component: BillingItemsViewComponent;
  let fixture: ComponentFixture<BillingItemsViewComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [BillingItemsViewComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(BillingItemsViewComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
