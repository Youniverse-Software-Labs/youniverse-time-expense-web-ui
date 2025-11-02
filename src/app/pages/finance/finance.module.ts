import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { PushPipe } from '@ngrx/component';
import { ConfirmDirective } from '../../core/confirm.directive';
import { FinanceRoutesModule } from './finance.routes';
import { CategoryViewComponent } from '../../view/finance/category-view/category-view.component';
import { AccountsplitupComponent } from '../../view/finance/accountsplitup/accountsplitup.component';
import { ImportmapperComponent } from '../../view/finance/importmapper/importmapper.component';
import { EuroFormatPipe } from '../../view/finance/pipes/euro-format.pipe';
import { GermanDateFormatPipe } from '../../view/finance/pipes/german-date-format.pipe';
import { PostinglinefinderComponent } from '../../view/finance/postinglinefinder/postinglinefinder.component';
import { PostingComponent } from '../../view/finance/posting/posting.component';
import { FinanceOverviewComponent } from '../../view/finance/finance-overview/finance-overview.component';
import { PositionviewComponent } from '../../view/finance/positionview/positionview.component';

@NgModule({
  declarations: [
    CategoryViewComponent,
    AccountsplitupComponent,
    ImportmapperComponent,
    EuroFormatPipe,
    GermanDateFormatPipe,
    PostinglinefinderComponent,
    PositionviewComponent,
    PostingComponent,
    FinanceOverviewComponent,
  ],
  imports: [
    CommonModule,
    FormsModule,
    ReactiveFormsModule,
    PushPipe,
    ConfirmDirective,
    FinanceRoutesModule,
  ],
  exports: [
    FinanceOverviewComponent, // Export if you need to use this component outside
  ],
})
export class FinanceModule {}
