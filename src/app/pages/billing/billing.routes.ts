import { RouterModule, Routes } from '@angular/router';
import { BillingCreateComponent } from '../../feature/billing/billing-create/billing-create.component';
import { NgModule } from '@angular/core';
import { BillingOverviewComponent } from '../../feature/billing/billing-overview/billing-overview.component';

export const BillingRoutes: Routes = [
  {
    path: '',
    component: BillingOverviewComponent,
  },
  { path: 'create', component: BillingCreateComponent },
];

@NgModule({
  imports: [RouterModule.forChild(BillingRoutes)],
  exports: [RouterModule],
})
export class BillingRoutesModule {}
