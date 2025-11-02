import { Injectable } from '@angular/core';
import { environment } from '../../../environments/environment';
import { Observable } from 'rxjs';
import {
  InvoiceState,
  ProjectInvoiceItemResponse,
} from '../models/invoice/invoice';
import { BaseHttpService } from './base-http.service';
import { Billing, BillingCreate } from '../models/invoice/billing.models';

@Injectable({
  providedIn: 'root',
})
export class InvoiceHttpService extends BaseHttpService<
  Billing,
  BillingCreate
> {
  override readonly baseUrl = environment.apiUrl + '/billing';

  getInvoiceItems(
    subProjectIds: string[],
    startDate: string,
    endDate: string
  ): Observable<ProjectInvoiceItemResponse> {
    const requestBody = {
      startDate,
      endDate,
      subProjectIds,
    };
    return this.http.post<ProjectInvoiceItemResponse>(
      `${this.baseUrl}/items`,
      requestBody
    );
  }

  updateInvoiceState(billingId: string, newState: InvoiceState) {
    return this.http.post<Billing>(
      `${this.baseUrl}/${billingId}/state/${newState}`,
      null
    );
  }
}
