import { Invoice, InvoiceItem } from './invoice';

export interface BillingCreate {
  performancePeriodStart: string;
  performancePeriodEnd: string;

  items: InvoiceItem[];

  projectId: number;
  subProjectIds: number[];

  dueInDays: number;
}

export interface Billing {
  id: string;

  performancePeriodStart: string;
  performancePeriodEnd: string;

  projectId: number;
  subProjectIds: number[];

  invoice: Invoice;

  documents: BillingDocument[];
}

export enum DocumentType {
  'INVOICE' = 'INVOICE',
  'TIME_EXPENSE' = 'TIME_EXPENSE',
}

export interface BillingDocument {
  id: string;
  url: string;
  type: DocumentType;
  fileName: string;
  createdAt: string;
}
