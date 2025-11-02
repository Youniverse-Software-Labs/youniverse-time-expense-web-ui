import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { InvoicesRoutesModule } from './invoices.routes';
import {
  InvoiceManagementComponentComponent,
  ItemTileComponent,
} from '../../view/invoice-management-component/invoice-management-component.component';
import { CreateDocumentComponent } from '../../view/create-document/create-document.component';
import { DocumentFormComponent } from '../../view/document-form/document-form.component';
import { TimeExpenseSelectorComponent } from '../../time-expense-selector/time-expense-selector.component';
import { CustomerStoreModule } from '../../store/customer-store/customer-store.module';
import { SubProjectStoreModule } from '../../store/sub-project-store/sub-project-store.module';
import { ProjectStoreModule } from '../../store/project-store/project-store.module';
import { ProjectMemberStoreModule } from '../../store/project-member-store/project-member-store.module';
import { ConfirmDirective } from '../../core/confirm.directive';

@NgModule({
  imports: [
    InvoiceManagementComponentComponent,
    ItemTileComponent,
    CreateDocumentComponent,
    DocumentFormComponent,
    TimeExpenseSelectorComponent,
    CommonModule,
    FormsModule,
    ReactiveFormsModule,
    CustomerStoreModule,
    SubProjectStoreModule,
    ProjectStoreModule,
    ProjectMemberStoreModule,
    InvoicesRoutesModule,
    ConfirmDirective,
  ],
})
export class InvoicesModule {}
