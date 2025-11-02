import { Injectable } from '@angular/core';
import { environment } from '../../../environments/environment';
import { BaseHttpService } from './base-http.service';
import { FixedProject, FixedProjectCreate } from '../models/fixed-project';

@Injectable({
  providedIn: 'root',
})
export class FixedProjectHttpService extends BaseHttpService<
  FixedProject,
  FixedProjectCreate
> {
  override readonly baseUrl = environment.apiUrl + '/fixprice';
}
