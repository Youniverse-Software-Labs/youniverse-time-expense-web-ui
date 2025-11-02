import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BillingOverviewTableComponent } from './billing-overview-table.component';

describe('BillingOverviewTableComponent', () => {
  let component: BillingOverviewTableComponent;
  let fixture: ComponentFixture<BillingOverviewTableComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [BillingOverviewTableComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(BillingOverviewTableComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
