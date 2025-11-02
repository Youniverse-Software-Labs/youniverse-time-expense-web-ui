import { Component, Input, OnInit } from '@angular/core';
import { CsvService } from '../../core/http-services/csv.service';

@Component({
  selector: 'tec-csv-table',
  styleUrls: ['./csv-data-viewer-component.scss'],
  templateUrl: './csv-data-viewer-component.html',
})
export class CSVDataViewerComponent implements OnInit {
  csvData: any[] = [];
  headers: string[] = [];

  cumulated = 0;

  @Input() title = '';
  @Input() reportType: ReportType = ReportType.WORKER;

  constructor(private csvService: CsvService) {}

  ngOnInit(): void {
    this.loadCsvData();
  }

  loadCsvData(): void {
    if (this.reportType == ReportType.PROJECT) {
      this.csvService.projectMonthly().subscribe((data: string) => {
        this.parseCsv(data);
      });
    }

    if (this.reportType == ReportType.WORKER) {
      this.csvService.perWorkerMonthly().subscribe((data: string) => {
        this.parseCsv(data);
      });
    }
  }

  parseCsv(csv: string): void {
    const lines = csv.split('\n');
    this.cumulated = 0;
    if (lines.length > 0) {
      this.headers = lines[0].split(','); // Assuming the first line contains the headers
      this.csvData = lines.slice(1).map(line => {
        const values = line.split(',');
        const obj: any = {};
        this.headers.forEach((header, index) => {
          obj[header] = values[index];
        });
        return obj;
      });

      for (const csvDatum of this.csvData) {
        const stunden = csvDatum['stunden'];
        const value = Number.parseFloat(stunden);

        // Check if value is a number
        if (!isNaN(value)) {
          this.cumulated += value;
        }
      }
    }
  }

  formatHeader(header: string): string {
    return header
      .split('_') // Split the string by underscores
      .map(word => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase()) // Capitalize the first letter of each word
      .join(' '); // Join the words with a space
  }
}

export enum ReportType {
  WORKER,
  PROJECT,
}
