import {
  Component,
  EventEmitter,
  inject,
  Input,
  OnChanges,
  Output,
  SimpleChanges,
} from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReportBillingRow, TimeExpenseDetailsSheet } from '../core/model';
import { UtilsHttpService } from '../core/utils-http.service';
import { Utilities } from '../core/utilities';
import { TimeExpenseHttpService } from '../core/http-services/time-expense-http.service';

@Component({
  selector: 'tec-time-expense-selector',
  templateUrl: './time-expense-selector.component.html',
  styleUrls: ['./time-expense-selector.component.scss'],
  standalone: true,
  imports: [CommonModule],
})
export class TimeExpenseSelectorComponent implements OnChanges {
  readonly #timeExpenseHttpService = inject(TimeExpenseHttpService);

  @Input() startDate?: string;
  @Input() endDate?: string;
  @Input() subProjectID?: string;

  @Output() selectedTimeExpenses = new EventEmitter<
    TimeExpenseDetailsSheet[]
  >();
  timeExpenses: TimeExpenseDetailsSheet[] = [];

  private publishSelectedItems() {
    let filteredSheets: TimeExpenseDetailsSheet[] = Utilities.deepCopyArray(
      this.timeExpenses
    );
    filteredSheets = filteredSheets.filter(
      sheet => sheet.allSelected === true || sheet.selected_rows_index
    );

    filteredSheets.forEach(sheet => {
      const newRows: ReportBillingRow[] = [];
      if (!sheet.allSelected) {
        sheet.selected_rows_index?.forEach(val => {
          newRows.push(sheet.rows[val]);
        });
        sheet.rows = newRows;
      }
    });

    this.selectedTimeExpenses.emit(filteredSheets);
  }

  ngOnChanges(changes: SimpleChanges) {
    if (!this.startDate || !this.endDate || !this.subProjectID) return;
    this.#timeExpenseHttpService
      .getTimeExpenses(this.subProjectID, this.startDate, this.endDate)
      .subscribe(data => {
        this.timeExpenses = data;
      });
  }
  toggleAllSelected(item: TimeExpenseDetailsSheet) {
    item.allSelected = !item.allSelected;

    if (!item.allSelected) {
      item.selected_rows_index = [];
    }

    this.publishSelectedItems();
  }

  isSelected(item: TimeExpenseDetailsSheet, rowIndex: number) {
    return item.allSelected || item.selected_rows_index?.includes(rowIndex);
  }

  selectRow(item: TimeExpenseDetailsSheet, rowIndex: number) {
    if (!item.selected_rows_index) item.selected_rows_index = [];

    if (!item.selected_rows_index?.includes(rowIndex))
      item.selected_rows_index?.push(rowIndex);
    else
      item.selected_rows_index.splice(
        item.selected_rows_index?.indexOf(rowIndex),
        1
      );

    this.publishSelectedItems();
  }
}
