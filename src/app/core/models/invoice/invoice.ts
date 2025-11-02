export interface InvoiceItem {
  description: string;
  units: number;
  pricePerUnit: number;
  total: number;
}
export enum InvoiceState {
  DRAFT = 'DRAFT', // The invoice is in preparation and not yet finalized
  ISSUED = 'ISSUED', // The invoice has been sent to the client
  PAID = 'PAID', // The invoice has been fully paid by the client
  PARTIALLY_PAID = 'PARTIALLY_PAID', // The invoice has been partially paid
  OVERDUE = 'OVERDUE', // The invoice is past its due date and remains unpaid
}

export interface Invoice extends InvoiceCreate {
  id: string;
  contactPersonId: number;
  customerId: number;
  state: InvoiceState;
  total: number;
  netAmount: number;
  taxes: number;
}

export interface InvoiceCreate {
  performancePeriodStart: string;
  performancePeriodEnd: string;

  items: InvoiceItem[];
}

export interface ProjectInvoiceItemResponse {
  invoiceItems: InvoiceItem[];
}
