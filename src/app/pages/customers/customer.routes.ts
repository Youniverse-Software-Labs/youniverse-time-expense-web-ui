import { RouterModule, Routes } from '@angular/router';
import { NgModule } from '@angular/core';
import { CustomerCreateComponent } from '../../feature/customer/customer-create/customer-create.component';
import { CustomerEditComponent } from '../../feature/customer/customer-edit/customer-edit.component';
import { CustomerListComponent } from '../../feature/customer/customer-list/customer-list.component';

export const CustomerRoutes: Routes = [
  { path: 'create', component: CustomerCreateComponent },
  { path: ':id', component: CustomerEditComponent },
  { path: '', component: CustomerListComponent },
];

@NgModule({
  imports: [RouterModule.forChild(CustomerRoutes)],
  exports: [RouterModule],
})
export class CustomerRoutesModule {}
