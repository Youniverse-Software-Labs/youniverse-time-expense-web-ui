import { Component, AfterViewInit } from '@angular/core';
import { OnInit } from '@angular/core';
import { FormBuilder, FormGroup } from '@angular/forms';
import { PostingLine } from '../posting/posting.component';
import { FinanceService } from '../../../core/http-services/finance.service';

@Component({
  selector: 'tec-postinglinefinder',
  templateUrl: './postinglinefinder.component.html',
  styleUrls: ['./postinglinefinder.component.css'],
})
export class PostinglinefinderComponent implements OnInit {
  searchForm!: FormGroup;
  data?: PostingLine[];
  totalSum = 0;
  loading = false;

  constructor(
    private formBuilder: FormBuilder,
    private financeService: FinanceService
  ) {}

  onSubmit(): void {
    if (this.searchForm.valid) {
      const formData = this.searchForm.value;
      console.log('Form Submitted:', formData);

      // Implement any form submission logic you need here
    } else {
      console.log('Form is invalid');
    }
  }

  ngOnInit(): void {
    const currentDate = new Date();
    const firstDayOfMonth = new Date(
      currentDate.getFullYear(),
      currentDate.getMonth(),
      1
    );
    const lastDayOfMonth = new Date(
      currentDate.getFullYear(),
      currentDate.getMonth() + 1,
      0
    );

    this.searchForm = this.formBuilder.group({
      startDate: [firstDayOfMonth.toISOString().split('T')[0]], // Format as 'YYYY-MM-DD'
      endDate: [lastDayOfMonth.toISOString().split('T')[0]],
      searchTerm: [''],
    });

    this.searchForm.valueChanges.subscribe(() => {
      this.performSearch();
    });
  }

  performSearch(): void {
    const searchParams = this.searchForm.value;
    this.loading = true;
    this.financeService.getPostingLines(searchParams).subscribe(data => {
      this.data = data;
      this.totalSum = this.data.reduce(
        (sum, item) => sum + (item.value || 0),
        0
      );
      this.loading = false;
    });
    console.log(
      'Search initiated with the following parameters:',
      searchParams
    );
  }
}
