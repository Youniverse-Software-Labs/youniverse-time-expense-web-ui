import { Component } from '@angular/core';
import { catchError } from 'rxjs/operators';
import { throwError } from 'rxjs';
import { Utilities } from '../../core/utilities';
import {
  Customer,
  Project,
  ProjectMember,
  TimeExpenseReport,
  TimeExpenseReportRequest,
} from '../../core/model';
import { defaultTimeExpenseReportRequest } from '../../core/mock';
import { TimeExpenseService } from '../time-exp/time-expense.service';
import { NotificationService } from '../../core/notification.service';
import { CommonModule, DatePipe } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'tec-time-exp-report',
  templateUrl: './time-exp-report.component.html',
  styleUrls: ['./time-exp-report.component.scss'],
  imports: [CommonModule, DatePipe, FormsModule],
  standalone: true,
})
export class TimeExpReportComponent {
  startDate: string = Utilities.getFirstDayOfMonth();
  endDate: string = Utilities.getCurrentDate();

  protected readonly Utilities = Utilities;
  protected requestData: TimeExpenseReportRequest =
    defaultTimeExpenseReportRequest();
  protected reportData: TimeExpenseReport[] = [];
  protected reportRequest: TimeExpenseReportRequest =
    defaultTimeExpenseReportRequest();

  projects: Project[] = [];
  employees: ProjectMember[] = [];
  customers: Customer[] = [];

  constructor(
    private timeExpenseService: TimeExpenseService,
    private notificationService: NotificationService
  ) {}

  ngOnInit() {
    // Fetch projects and employees from the backend API
    this.timeExpenseService.getProjects().subscribe(projects => {
      this.projects = projects;
    });

    this.timeExpenseService.getEmployees().subscribe(employees => {
      this.employees = employees;
    });
  }

  submitForm() {
    //Create request <- JSON of form {'startDate' : date_from, 'endDate' : date_from, 'aggregateBy' : 'customer' or 'project' or 'projectMember' or 'subProject'}
    const startDate = this.startDate;
    const endDate = this.endDate;
    let entityType = '';

    const entityTypeRadios = document.getElementsByName('entityType');
    for (let i = 0; i < entityTypeRadios.length; i++) {
      const radio = entityTypeRadios[i] as HTMLInputElement;
      if (radio.checked) {
        entityType = radio.value;
        break;
      }
    }
    const request = {
      startDate: startDate,
      endDate: endDate,
      aggregateBy: entityType,
    };

    console.log('timeexpense report request', request);

    this.requestData = request;
    this.timeExpenseService
      .getTimeExpenseReport(
        request.startDate,
        request.endDate,
        request.aggregateBy
      )
      .pipe(
        catchError(error => {
          this.notificationService.error(
            'Fehler beim Erstellen des Zeitaufwand Berichts',
            'Zeitaufwand Reports'
          );
          return throwError(error);
        })
      )
      .subscribe(data => {
        this.reportData = data;
        this.reportRequest = request;
        if (this.reportData.length == 0)
          this.notificationService.error('Keine Daten gefunden', '');
      });
    console.log('timeexpense report result', this.reportData);
  }
}
