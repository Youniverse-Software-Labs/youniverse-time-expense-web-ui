import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { ConfirmDirective } from '../../core/confirm.directive';
import { BillingCreateComponent } from '../../feature/billing/billing-create/billing-create.component';
import { BillingRoutesModule } from './billing.routes';
import { BillingOverviewComponent } from '../../feature/billing/billing-overview/billing-overview.component';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    ReactiveFormsModule,
    BillingRoutesModule,
    ConfirmDirective,
    BillingCreateComponent,
    BillingOverviewComponent,
  ],
})
export class BillingModule {}
