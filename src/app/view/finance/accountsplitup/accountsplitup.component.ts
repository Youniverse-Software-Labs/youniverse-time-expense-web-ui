import { Component, EventEmitter, Input, Output, OnInit } from '@angular/core';
import { PostingLine } from '../posting/posting.component';
import { FinanceService } from '../../../core/http-services/finance.service';

@Component({
  selector: 'tec-accountsplitup',
  templateUrl: './accountsplitup.component.html',
  styleUrls: ['./accountsplitup.component.css'],
})
export class AccountsplitupComponent implements OnInit {
  @Input() accountElement: any;
  @Input() showSplitup = false;
  @Input() title?: string;

  @Input() data?: PostingLine[];

  constructor(private financeService: FinanceService) {}

  ngOnInit() {
    // Ensure selectedItem is initialized before making the API call
    if (this.accountElement && this.showSplitup) {
      this.financeService
        .getSplitUp(
          this.accountElement.id,
          this.accountElement.year,
          this.accountElement.month
        )
        .subscribe(data => {
          this.data = data;
        });
    }
  }

  onDragStart(event: DragEvent, item: PostingLine): void {
    event.dataTransfer?.setData('application/json', JSON.stringify(item));
  }

  // Handle the drag end event
  onDragEnd(event: DragEvent, item: PostingLine): void {
    console.log(`Drag ended for item ${item.id}`);
    if (this.data) {
      this.data = this.data.filter(postingLine => postingLine.id !== item.id);
    }
    // Additional logic if needed after drag ends successfully
  }
}
