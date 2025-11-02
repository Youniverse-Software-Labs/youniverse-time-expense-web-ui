import { Component, Input } from '@angular/core';
import { CurrencyPipe } from '@angular/common';
import { InvoiceItem } from '../../../core/models/invoice/invoice';

@Component({
  selector: 'tec-billing-items-view',
  standalone: true,
  imports: [CurrencyPipe],
  templateUrl: './billing-items-view.component.html',
  styleUrl: './billing-items-view.component.scss',
})
export class BillingItemsViewComponent {
  @Input() items!: InvoiceItem[];

  getNetAmount(): number {
    return this.items.reduce(
      (previousValue, currentValue) => previousValue + currentValue.total,
      0
    );
  }

  getTaxes(): number {
    return this.getNetAmount() * 0.19;
  }

  getTotal(): number {
    return this.getNetAmount() * 1.19;
  }
}
