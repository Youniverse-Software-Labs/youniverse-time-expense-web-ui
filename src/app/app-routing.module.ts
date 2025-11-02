import { Routes } from '@angular/router';
import { MsalGuard } from '@azure/msal-angular';
import { LandingComponent } from './view/landing/landing.component';
import { TimeExpComponent } from './feature/time-exp/time-exp.component';
import { NotFoundPageComponent } from './view/not-found-page/not-found-page.component';

export const routes: Routes = [
  { path: '', component: LandingComponent },
  { path: 'texp', component: TimeExpComponent },
  { path: 'landing', component: LandingComponent },
  {
    path: 'customers',
    canActivate: [MsalGuard],
    loadChildren: () =>
      import('./pages/customers/customer.module').then(m => m.CustomerModule),
  },
  {
    path: 'projects',
    canActivate: [MsalGuard],
    loadChildren: () =>
      import('./pages/projects/project.module').then(m => m.ProjectModule),
  },
  {
    path: 'project-members',
    canActivate: [MsalGuard],
    loadChildren: () =>
      import('./pages/project-members/project-member.module').then(
        m => m.ProjectMemberModule
      ),
  },
  {
    path: 'time-expenses',
    canActivate: [MsalGuard],
    loadChildren: () =>
      import('./pages/time-expenses/time-expenses.module').then(
        m => m.TimeExpensesModule
      ),
  },
  {
    path: 'holidays',
    canActivate: [MsalGuard],
    loadChildren: () =>
      import('./pages/holidays/holidays.module').then(m => m.HolidaysModule),
  },
  {
    path: 'notifications',
    canActivate: [MsalGuard],
    loadChildren: () =>
      import('./pages/notifications/notification.module').then(
        m => m.NotificationModule
      ),
  },
  {
    path: 'younivoice',
    canActivate: [MsalGuard],
    loadChildren: () =>
      import('./pages/invoices/invoices.module').then(m => m.InvoicesModule),
  },
  {
    path: 'billing',
    canActivate: [MsalGuard],
    loadChildren: () =>
      import('./pages/billing/billing.routes').then(m => m.BillingRoutesModule),
  },
  {
    path: 'finance',
    canActivate: [MsalGuard],
    loadChildren: () =>
      import('./pages/finance/finance.module').then(m => m.FinanceModule),
  },

  { path: '**', component: NotFoundPageComponent },
];
