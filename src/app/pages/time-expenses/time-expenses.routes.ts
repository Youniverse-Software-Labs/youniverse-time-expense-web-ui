import { RouterModule, Routes } from '@angular/router';
import { NgModule } from '@angular/core';
import { TimeExpWrapperComponent } from '../../feature/time-exp-wrapper/time-exp-wrapper.component';
import { TimeExpReportComponent } from '../../feature/time-exp-report/time-exp-report.component';

export const TimeExpensesRoutes: Routes = [
  { path: 'report', component: TimeExpReportComponent },
  { path: ':id', component: TimeExpWrapperComponent },
  { path: '', component: TimeExpWrapperComponent },
];

@NgModule({
  imports: [RouterModule.forChild(TimeExpensesRoutes)],
  exports: [RouterModule],
})
export class TimeExpensesRoutesModule {}
