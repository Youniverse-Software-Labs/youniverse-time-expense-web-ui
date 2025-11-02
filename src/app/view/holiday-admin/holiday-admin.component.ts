import { Component, OnInit } from '@angular/core';
import { HolidayHttpService } from '../../core/http-services/holiday-http.service';
import { ProjectMemberWorkingDetails } from '../../core/model';
import { NgForOf } from '@angular/common';

@Component({
  selector: 'tec-holiday-admin',
  standalone: true,
  imports: [NgForOf],
  templateUrl: './holiday-admin.component.html',
  styleUrl: './holiday-admin.component.scss',
})
export class HolidayAdminComponent implements OnInit {
  details: ProjectMemberWorkingDetails[] = [];
  constructor(private http: HolidayHttpService) {}

  ngOnInit(): void {
    this.http.getAdminView().subscribe(data => {
      this.details = data;
    });
  }
}
