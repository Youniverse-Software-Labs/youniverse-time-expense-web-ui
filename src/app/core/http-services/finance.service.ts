import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { HttpClient } from '@angular/common/http';
import {
  FinancialItem,
  FinancialReport,
  NameMapping,
  Periodicity,
  ValueRow,
  Category,
  CategoryViewRequest,
  ReportRequest,
} from '../models/financialmodel';
import {
  Import,
  PostingLine,
} from '../../view/finance/posting/posting.component';
import { environment } from '../../../environments/environment';

@Injectable({
  providedIn: 'root',
})
export class FinanceService {
  private apiUrl = 'https://finance-service.youniverse.world/api/v1';
  private postings = this.apiUrl + '/postings';

  dialogData: any;
  constructor(private http: HttpClient) {}

  updateFinancialItem(item: FinancialItem): Observable<FinancialItem> {
    return this.http.post<FinancialItem>(
      this.apiUrl + '/item/' + item.id + '/update',
      item
    );
  }

  toggleExpansionState(item_id: number): Observable<any> {
    return this.http.post<any>(this.apiUrl + '/toggle/' + item_id, {});
  }

  dropItem(source_id: string, target_id: string): Observable<any> {
    return this.http.post<any>(
      this.apiUrl + '/drop/' + source_id + '/' + target_id,
      {}
    );
  }

  create(item_id: number, name: string, position: boolean): Observable<any> {
    return this.http.put<any>(
      this.apiUrl + '/position/' + item_id + '/create',
      {
        name,
        position,
      }
    );
  }

  delete(item_id: number): Observable<any> {
    return this.http.delete<any>(this.apiUrl + '/delete/' + item_id);
  }

  getSplitUp(
    accountID: number,
    year: number,
    month: number
  ): Observable<PostingLine[]> {
    return this.http.get<PostingLine[]>(
      `${this.postings}/details/${accountID}/${year}/${month}`
    );
  }

  getPostingLines(searchParams: any): Observable<PostingLine[]> {
    return this.http.post<PostingLine[]>(
      `${this.apiUrl}/transactions/postings/search`,
      searchParams
    );
  }

  getReports(): Observable<FinancialReport[]> {
    return this.http.get<FinancialReport[]>(this.apiUrl + '/position/roots');
  }

  getCategories(): Observable<Category[]> {
    return this.http.get<Category[]>(this.apiUrl + '/categories');
  }

  getUncategorizedTransactions(): Observable<PostingLine[]> {
    return this.http.get<PostingLine[]>(
      this.apiUrl + '/transactions/uncategorized'
    );
  }

  updateMappings(
    newMappings: Map<number, number[]>
  ): Observable<PostingLine[]> {
    const swappedArray: [number, number][] = [];

    // Iterate over each entry in the Map
    newMappings.forEach((values, key) => {
      values.forEach(value => {
        // Swap each number in the array as a key with the original map key as the value
        swappedArray.push([value, key]);
      });
    });

    return this.http.post<PostingLine[]>(
      this.apiUrl + '/import/mapping/update',
      swappedArray
    );
  }

  deleteCategory(category: Category) {
    return this.http.delete<Category>(this.apiUrl + `/category/${category.id}`);
  }

  createPostingFromFile(posting: any): Observable<any> {
    return this.http.post<any>(this.apiUrl + '/values/posting', posting);
  }

  createPosting(posting: any): Observable<any> {
    return this.http.post<any>(this.apiUrl + '/posting/create', posting);
  }

  editValue(valueRequest: any): Observable<any> {
    return this.http.post<any>(this.apiUrl + '/values/post', valueRequest);
  }

  deleteView(report_id: number) {
    return this.http.delete<any>(this.apiUrl + '/deleteview/' + report_id);
  }

  getReport(request: ReportRequest): Observable<CategoryViewRequest> {
    return this.http.post<CategoryViewRequest>(
      this.apiUrl + '/report',
      request
    );
  }

  getImports(): Observable<Import[]> {
    return this.http.get<Import[]>(this.apiUrl + '/postings');
  }
}
