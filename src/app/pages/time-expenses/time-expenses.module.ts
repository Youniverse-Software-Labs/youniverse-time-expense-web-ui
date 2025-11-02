import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { PushPipe } from '@ngrx/component';
import { ProjectStoreModule } from '../../store/project-store/project-store.module';
import { ConfirmDirective } from '../../core/confirm.directive';
import { ProjectMemberStoreModule } from '../../store/project-member-store/project-member-store.module';
import { CustomerStoreModule } from '../../store/customer-store/customer-store.module';
import { TimeExpenseStoreModule } from '../../store/time-expense-store/time-expense-store.module';
import { TimeExpensesRoutesModule } from './time-expenses.routes';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    ReactiveFormsModule,
    PushPipe,
    ConfirmDirective,
    ProjectStoreModule,
    ProjectMemberStoreModule,
    CustomerStoreModule,
    TimeExpenseStoreModule,
    TimeExpensesRoutesModule,
  ],
})
export class TimeExpensesModule {}
