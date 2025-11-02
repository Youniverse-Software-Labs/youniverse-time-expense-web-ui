import { Component, OnInit } from '@angular/core';
import {
  FinancialItem,
  FinancialReport,
  Periodicity,
  ValueRow,
  Category,
  CategoryViewRequest,
  DataLevel,
} from '../../../core/models/financialmodel';
import { FinanceService } from '../../../core/http-services/finance.service';
import { formatDate } from '@angular/common';

@Component({
  selector: 'tec-positionview',
  templateUrl: './positionview.component.html',
  styleUrls: ['./positionview.component.css'],
})
export class PositionviewComponent implements OnInit {
  public viewData?: CategoryViewRequest = CategoryViewRequest.empty();

  public periodicity = Periodicity.YEARLY;
  public dataLevel = DataLevel.IST;

  lastClickedValueRowIndex = -1;
  date: string;

  constructor(private financeService: FinanceService) {
    const now = new Date();
    const currentYear = now.getFullYear();

    const today = new Date();
    this.date = new Date(today.getFullYear(), today.getMonth(), 1)
      .toISOString()
      .slice(0, 10);
  }

  ngOnInit() {
    const request = {
      startDate: '2024-01',
      endDate: '2024-12',
    };
    this.financeService.getReport(request).subscribe(data => {
      this.viewData = data;
    });
  }

  selectedFile: File | null = null;

  onDragOver(event: DragEvent) {
    event.preventDefault();
  }

  onDrop(event: DragEvent) {
    event.preventDefault();
    const files = event.dataTransfer?.files;
    if (files && files.length > 0) {
      this.handleFile(files[0]);
    }
  }

  onFileSelected(event: Event) {
    const inputElement = event.target as HTMLInputElement;
    const files = inputElement.files;
    if (files && files.length > 0) {
      this.handleFile(files[0]);
    }
  }

  handleFile(file: File) {
    this.selectedFile = file;
    // Handle file upload logic here
    const reader = new FileReader();
    reader.onload = event => {
      const fileContent = event.target?.result as string;

      // Call a route with the file content using HttpClient
      this.financeService.createPostingFromFile(fileContent).subscribe(
        response => {
          console.log('File content sent successfully', response);
          this.ngOnInit();
        },
        error => {
          console.error('Error sending file content', error);
        }
      );
    };
    reader.readAsText(file);
  }

  clearSelectedFile() {
    this.selectedFile = null;
  }

  compute(view: Category, header: boolean): string {
    let style = '';

    if (header) {
      style += 'padding-left: ' + (view.level! * 20 + 10) + 'px;';
    }

    if (view.children.length > 0) {
      style += 'cursor: pointer;';
      if (view.name.includes('Kapitalbedarf')) style += 'font-weight: bold;';
    }
    return style;
  }

  computeRowStyle(row: Category): string {
    let style = '';
    if (row.isOpen) {
      style += 'border-bottom: 1px dashed grey;';
      style += 'color: #121122;';
      style += 'font-weight: bolder;';
    }

    return style;
  }

  formatDateToMonthName(dateString: string): string {
    const date = new Date(dateString + '-01'); // Append '-01' to make it a valid date

    if (isNaN(date.getTime())) {
      return dateString; // Return original if not a valid date
    }

    return date.toLocaleDateString('de-DE', { month: 'long' });
  }

  formatDateToDisplay(dateString: string, monthOnly = false): string {
    const date = new Date(dateString + '-01'); // Append a day to create a valid Date object
    const options: Intl.DateTimeFormatOptions = {
      year: 'numeric',
      month: 'long',
    };
    return date.toLocaleDateString('de-DE', options); // 'de-DE' for German format
  }

  toggleExpansionState(item: Category) {
    this.financeService.toggleExpansionState(item.id).subscribe(data => {
      // empty
    });
  }

  create(item_id: number, name: string, position: boolean) {
    this.financeService.create(item_id, name, position).subscribe(data => {
      this.ngOnInit();
    });
  }

  delete(item_id: number) {
    this.financeService.delete(item_id).subscribe(data => {
      this.ngOnInit();
    });
  }

  reports: FinancialReport[] = [];

  changePeriodicity() {
    this.periodicity++;
    this.periodicity %= Object.values(Periodicity).length;
  }

  changeDataLevel() {
    this.dataLevel++;
    this.dataLevel %= Object.values(DataLevel).length;
  }

  reload() {
    this.ngOnInit();
  }

  formatPeriodicity(periodicity: Periodicity) {
    switch (periodicity) {
      case Periodicity.YEARLY:
        return 'Jahresansicht';
    }
    return 'Monatsansicht';
  }

  formatDataLevel(dataLevel: DataLevel) {
    switch (dataLevel) {
      case DataLevel.IST:
        return 'IST';
    }
    return 'Plan';
  }

  protected readonly formatDate = formatDate;
}
