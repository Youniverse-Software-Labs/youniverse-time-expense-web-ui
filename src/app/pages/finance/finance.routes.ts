import { RouterModule, Routes } from '@angular/router';
import { NgModule } from '@angular/core';
import { FinanceOverviewComponent } from '../../view/finance/finance-overview/finance-overview.component';
import { PostinglinefinderComponent } from '../../view/finance/postinglinefinder/postinglinefinder.component';

export const FinanceRoutes: Routes = [
  { path: 'finance', component: FinanceOverviewComponent },
  { path: '', component: FinanceOverviewComponent },
  { path: 'postings', component: PostinglinefinderComponent },
];

@NgModule({
  imports: [RouterModule.forChild(FinanceRoutes)],
  exports: [RouterModule],
})
export class FinanceRoutesModule {}
