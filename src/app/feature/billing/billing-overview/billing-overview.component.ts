import { Component, inject } from '@angular/core';
import { BillingFormComponent } from '../billing-form/billing-form.component';
import { BillingOverviewTableComponent } from '../billing-overview-table/billing-overview-table.component';
import { RouterLink } from '@angular/router';
import { BillingSignalStore } from '../../../store/billing-signal-store/billing.signal-store';

@Component({
  selector: 'tec-billing-overview',
  standalone: true,
  imports: [BillingFormComponent, BillingOverviewTableComponent, RouterLink],
  templateUrl: './billing-overview.component.html',
  styleUrl: './billing-overview.component.scss',
})
export class BillingOverviewComponent {
  readonly billingStore = inject(BillingSignalStore);
}
