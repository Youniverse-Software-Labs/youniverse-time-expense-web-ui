import { CommonModule } from '@angular/common';
import { NgModule } from '@angular/core';
import { PushPipe } from '@ngrx/component';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { CustomerListComponent } from '../../feature/customer/customer-list/customer-list.component';
import { CustomerCreateComponent } from '../../feature/customer/customer-create/customer-create.component';
import { CustomerEditComponent } from '../../feature/customer/customer-edit/customer-edit.component';
import { CustomerFormComponent } from '../../feature/customer/customer-form/customer-form.component';
import { CustomerStoreModule } from '../../store/customer-store/customer-store.module';
import { CustomerRoutesModule } from './customer.routes';
import { ConfirmDirective } from '../../core/confirm.directive';

@NgModule({
  imports: [
    CustomerCreateComponent,
    CustomerEditComponent,
    CustomerListComponent,
    CustomerFormComponent,
    FormsModule,
    ReactiveFormsModule,
    CommonModule,
    CustomerStoreModule,
    CustomerRoutesModule,
    PushPipe,
    ConfirmDirective,
  ],
})
export class CustomerModule {}
