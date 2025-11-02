import { Component } from '@angular/core';
import { FinanceService } from '../../../core/http-services/finance.service';

export interface Import {
  id: number;
  name: string;
  modified: Date;
  postingLines: PostingLine[];
}

export interface PostingLine {
  date: number[];
  entryType: string;
  id: number;
  name: string;
  value: number;
  modified: string;
  description: string;
  postingId: number;
}

@Component({
  selector: 'tec-posting',
  templateUrl: './posting.component.html',
  styleUrls: ['./posting.component.css'],
})
export class PostingComponent {
  periodCount = 12;

  // Use ViewChild to get a reference to the paginator
  public posting?: Import[];

  constructor(private service: FinanceService) {
    this.service.getImports().subscribe(res => {
      this.posting = res;
    });
  }

  formatCell(value: any): string {
    let style = '';
    if (Number.parseFloat(value) < 0) style = style + 'color: red;';
    else style = style + 'color: black;';

    return style;
  }

  createPosting() {
    this.service.createPosting(this.posting).subscribe(data => {
      // empty
    });
  }

  onDelete(row: Import) {
    // empty
  }

  onRecalculate(row: Import) {
    // empty
  }
}
