import { Component, inject } from '@angular/core';
import { SubProjectFormComponent } from '../../sub-project/sub-project-form/sub-project-form.component';
import { BillingFormComponent } from '../billing-form/billing-form.component';
import { InvoiceHttpService } from '../../../core/http-services/invoice-http.service';
import { Router } from '@angular/router';
import { BillingCreate } from '../../../core/models/invoice/billing.models';

@Component({
  selector: 'tec-billing-create',
  standalone: true,
  imports: [SubProjectFormComponent, BillingFormComponent],
  templateUrl: './billing-create.component.html',
  styleUrl: './billing-create.component.scss',
})
export class BillingCreateComponent {
  readonly invoiceHttpService = inject(InvoiceHttpService);
  readonly router = inject(Router);

  createBilling(billing: BillingCreate) {
    this.invoiceHttpService.create(billing).subscribe(result => {
      this.router.navigate(['/billing']);
    });
  }
}
