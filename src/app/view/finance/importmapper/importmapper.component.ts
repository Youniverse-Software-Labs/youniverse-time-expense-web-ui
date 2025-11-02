import { Component, OnInit } from '@angular/core';
import { FinanceService } from '../../../core/http-services/finance.service';
import { PostingLine } from '../posting/posting.component';
import { Category } from '../../../core/models/financialmodel';

@Component({
  selector: 'tec-importmapper',
  templateUrl: './importmapper.component.html',
  styleUrls: ['./importmapper.component.css'],
})
export class ImportmapperComponent implements OnInit {
  categories: Category[] = [];
  unclearedPostings: PostingLine[] = [];
  readonly assignedMappings: Map<number, number[]> = new Map<
    number,
    number[]
  >();

  constructor(private financeService: FinanceService) {
    const demoPostingLine: PostingLine = {
      id: 4509,
      name: 'Gastronomie',
      modified: '1702396931.811855000',
      description:
        'ec-gaa/pos il mulino berlin   10.11.2023 12:58 uhr e kf03 ec-terminal 68241943 e2e-id 68241943074753101123 125815',
      postingId: 9,
      date: [2023, 11, 14],
      value: -3600,
      entryType: 'Credit',
    };
    this.unclearedPostings.push(demoPostingLine);
  }

  ngOnInit(): void {
    this.financeService.getCategories().subscribe(data => {
      this.categories = data;
    });

    this.financeService.getUncategorizedTransactions().subscribe(data => {
      this.unclearedPostings = data;
    });
  }

  saveMappings() {
    console.log(this.assignedMappings);
    if (this.assignedMappings.size == 0) return;
    this.financeService
      .updateMappings(this.assignedMappings)
      .subscribe(data => {
        this.unclearedPostings = data;
        this.assignedMappings.clear();
        console.log('mappings updated');
      });
  }

  getTotalSum() {
    return this.unclearedPostings.reduce(
      (sum, postingLine) => sum + postingLine.value,
      0
    );
  }
}
