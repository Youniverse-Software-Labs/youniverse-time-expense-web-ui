import { Component, Input } from '@angular/core';
import { Document } from '../../core/model';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../../environments/environment';
import { CommonModule, DatePipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { ConfirmDirective } from '../../core/confirm.directive';

@Component({
  selector: 'item-tile',
  templateUrl: 'item-tile.component.html',
  styleUrls: ['item-tile.component.css'],
  standalone: true,
  imports: [CommonModule, DatePipe, ConfirmDirective],
})
export class ItemTileComponent {
  private downloadURL = environment.invoice_apiUrl + 'pdf/';
  private deleteURL = environment.invoice_apiUrl + 'pdf/delete/';

  @Input() item!: Document; // Assuming the item object has properties like 'name', 'description', and 'imageUrl'

  constructor(private http: HttpClient) {}
  delete(item: Document) {
    // Make an HTTP GET request to your REST endpoint
    this.http.delete<Document[]>(this.deleteURL + item.id).subscribe(
      response => {
        window.location.reload();
        console.log('deleted');
      },
      error => {
        console.error('Error fetching items:', error);
      }
    );
  }

  download(item: Document) {
    this.http
      .get(this.downloadURL + item.url, { responseType: 'blob' })
      .subscribe((response: Blob) => {
        const blob = new Blob([response], { type: 'application/pdf' });
        const url = window.URL.createObjectURL(blob);
        window.open(url, '_blank');
        setTimeout(() => window.URL.revokeObjectURL(url), 100);
      });
  }
}

@Component({
  selector: 'tec-invoice-management-component',
  templateUrl: './invoice-management-component.component.html',
  styleUrls: ['./invoice-management-component.component.scss'],
  standalone: true,
  imports: [CommonModule, RouterLink, FormsModule, DatePipe, ItemTileComponent],
})
export class InvoiceManagementComponentComponent {
  private queryURL = environment.invoice_apiUrl + 'pdf/query';

  items: Document[] = [
    {
      id: '2',
      created_at: '2023-06-14T19:33:42.327Z',
      document_name: 'DUMMY DOCUMENT',
      title: 'NO SERVER CONNECTION',
      hours: 35,
      cash: 1178.1,
    },
  ];
  filteredItems: Document[] = this.items;
  searchTerm = '';

  filterType = 'all';
  selectedCount = 0;
  groupedItems: { [month: string]: Document[] } = {};

  constructor(private http: HttpClient) {}

  ngOnInit() {
    this.filterItems();
    this.fetchItems();
  }

  fetchItems() {
    // Make an HTTP GET request to your REST endpoint
    this.http.get<Document[]>(this.queryURL).subscribe(
      response => {
        this.items = response;
        this.filteredItems = this.items;
        this.filterItems();
      },
      error => {
        console.error('Error fetching items:', error);
      }
    );
  }
  filterItems() {
    // Apply search filter and type filter
    this.filteredItems = this.items.filter(item => {
      const nameMatch = item.name
        ?.toLowerCase()
        .includes(this.searchTerm.toLowerCase());
      const titleMatch = item.title
        .toLowerCase()
        .includes(this.searchTerm.toLowerCase());

      let typeMatch = true;
      if (this.filterType !== 'all') {
        typeMatch = item.document_type === this.filterType;
      }

      return (nameMatch || titleMatch) && typeMatch;
    });

    // Group items by month
    this.groupedItems = {};

    for (const item of this.filteredItems) {
      const date = new Date(item.created_at);
      const month = `${date.getFullYear()}-${date.getMonth() + 1}`;

      if (!this.groupedItems[month]) {
        this.groupedItems[month] = [];
      }

      this.groupedItems[month].push(item);
    }
  }

  computeRevenue(items: Document[]): string {
    const total: number = items.reduce(
      (acc, item) => acc + Number(item.cash),
      0
    );
    const formattedTotal = new Intl.NumberFormat('de-DE', {
      style: 'currency',
      currency: 'EUR',
    }).format(total);
    return formattedTotal;
  }

  computeHours(items: Document[]): string {
    const total: number = items.reduce(
      (acc, item) => acc + Number(item.hours),
      0
    );

    return total + ' h';
  }

  updateSelectedCount() {
    this.selectedCount = this.filteredItems.filter(
      item => item.selected
    ).length;
  }

  performOperation() {
    // Perform the desired operation on the selected items
    const selectedItems = this.filteredItems.filter(item => item.selected);
    // Perform your operation here using the selectedItems array
    console.log('Performing operation on selected items:', selectedItems);

    // Reset selected count after performing the operation
    this.selectedCount = 0;
  }

  protected readonly Object = Object;
}
