import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import {BookableProject} from "../../core/model";

@Injectable({
  providedIn: 'root',
})
export class TimeExpenseService {
  private apiUrl = environment.apiUrl;

  constructor(private http: HttpClient) {}

  getTimeExpenseReport(
    dateFrom: string,
    dateTo: string,
    entityType: string
  ): Observable<any> {
    //http://localhost:8080/api/v1/report/2023-06-01/2023-08-02/project
    return this.http.get<any[]>(
      `${this.apiUrl}/report/${entityType}/${dateFrom}/${dateTo}`
    );
  }
  getProjects(): Observable<any[]> {
    const url = `${this.apiUrl}/projects`;
    return this.http.get<any[]>(url);
  }

  getBookableProjects(): Observable<BookableProject[]> {
    const url = `${this.apiUrl}/timeexpenses/bookableprojects`;
    return this.http.get<BookableProject[]>(url);
  }

  getEmployees(): Observable<any[]> {
    const url = `${this.apiUrl}/projectmembers`;
    return this.http.get<any[]>(url);
  }

  getTimeExpenses(employeeId: number, date: string): Observable<any> {
    const url = `${this.apiUrl}/timeexpenses/${employeeId}/day/${date}`;
    return this.http.get<any>(url);
  }

  getTimeExpensesRange(
    employeeId: number,
    startDate: string,
    endDate: string
  ): Observable<any> {
    const url = `${this.apiUrl}/timeexpenses/${employeeId}/range/${startDate}/${endDate}`;
    return this.http.get<any[]>(url);
  }

  saveTimeExpenses(
    employeeId: number,
    date: string,
    timeExpense: any
  ): Observable<any> {
    const url = `${this.apiUrl}/timeexpenses/${employeeId}/day/${date}`;
    return this.http.post<any>(url, timeExpense);
  }
}
