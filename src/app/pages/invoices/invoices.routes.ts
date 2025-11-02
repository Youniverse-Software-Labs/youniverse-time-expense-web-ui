import { RouterModule, Routes } from '@angular/router';
import { NgModule } from '@angular/core';
import { InvoiceManagementComponentComponent } from '../../view/invoice-management-component/invoice-management-component.component';
import { CreateDocumentComponent } from '../../view/create-document/create-document.component';

export const InvoicesRoutes: Routes = [
  {
    path: '',
    component: InvoiceManagementComponentComponent,
  },
  { path: 'create', component: CreateDocumentComponent },
];

@NgModule({
  imports: [RouterModule.forChild(InvoicesRoutes)],
  exports: [RouterModule],
})
export class InvoicesRoutesModule {}
