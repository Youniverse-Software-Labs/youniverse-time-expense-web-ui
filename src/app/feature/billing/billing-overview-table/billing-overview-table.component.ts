import { Component, inject, OnInit } from '@angular/core';
import { BillingSignalStore } from '../../../store/billing-signal-store/billing.signal-store';
import { CurrencyPipe, DatePipe, KeyValuePipe } from '@angular/common';
import { ProjectSignalStore } from '../../../store/project-signal-store/project.signal-store';
import { BillingFormComponent } from '../billing-form/billing-form.component';
import { SubProjectSignalStore } from '../../../store/sub-project-signal-store/sub-project.signal-store';
import { RouterLink } from '@angular/router';
import { ConfirmationDialogService } from '../../../shared/confirm-dialog/confirmation-dialog.service';
import { BillingItemsViewComponent } from '../billing-items-view/billing-items-view.component';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import {
  Billing,
  BillingDocument,
  DocumentType,
} from '../../../core/models/invoice/billing.models';
import { HttpClient } from '@angular/common/http';
import { concatMap, first, from } from 'rxjs';
import { InvoiceState } from '../../../core/models/invoice/invoice';
import { map } from 'rxjs/operators';

@Component({
  selector: 'tec-billing-overview-table',
  standalone: true,
  imports: [
    CurrencyPipe,
    DatePipe,
    BillingFormComponent,
    RouterLink,
    BillingItemsViewComponent,
    FormsModule,
    ReactiveFormsModule,
    KeyValuePipe,
  ],
  templateUrl: './billing-overview-table.component.html',
  styleUrl: './billing-overview-table.component.scss',
})
export class BillingOverviewTableComponent implements OnInit {
  readonly billingStore = inject(BillingSignalStore);
  readonly projectStore = inject(ProjectSignalStore);
  readonly subProjectStore = inject(SubProjectSignalStore);
  readonly confirmationDialogService = inject(ConfirmationDialogService);
  readonly http = inject(HttpClient);

  ngOnInit() {
    this.billingStore.loadAll();
  }

  deleteConfirmation(id: string) {
    this.confirmationDialogService
      .confirm(
        'Projektabrechnung löschen?',
        `Wollen Sie die Projektabrechnung mit der ID: <strong>${id}</strong> wirklich löschen?`
      )
      .then(confirmed => (confirmed ? this.billingStore.delete(id) : null))
      .catch(() =>
        console.log(
          'User dismissed the dialog (e.g., by using ESC, clicking the cross icon, or clicking outside the dialog)'
        )
      );
  }

  downloadAll(billingDocuments: BillingDocument[]) {
    from(billingDocuments)
      .pipe(
        concatMap((billingDocument: BillingDocument) =>
          this.http
            .get(billingDocument.url, {
              responseType: 'blob',
            })
            .pipe(map(blob => ({ blob, billingDocument })))
        )
      )
      .subscribe(result => {
        const anchor = document.createElement('a');
        anchor.download = result.billingDocument.fileName;
        anchor.href = (window.webkitURL || window.URL).createObjectURL(
          result.blob
        );
        anchor.click();
      });
  }

  download(billingDocument: BillingDocument) {
    this.http
      .get(billingDocument.url, {
        responseType: 'blob',
      })
      .pipe(first())
      .subscribe(blob => {
        const anchor = document.createElement('a');
        anchor.download = billingDocument.fileName;
        anchor.href = (window.webkitURL || window.URL).createObjectURL(blob);
        anchor.click();
      });
  }

  getInvoiceDocuments(billing: Billing) {
    return billing.documents.filter(d => d.type === DocumentType.INVOICE);
  }

  getTimeExpenseDocuments(billing: Billing) {
    return billing.documents.filter(d => d.type === DocumentType.TIME_EXPENSE);
  }

  updateInvoiceState(billingId: string, newState: InvoiceState) {
    console.log('update invoice state', billingId, newState);
    this.billingStore.updateBillingState({ billingId, invoiceState: newState });
  }

  protected readonly InvoiceState = InvoiceState;
}
