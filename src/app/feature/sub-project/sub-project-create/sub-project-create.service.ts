import { Injectable } from '@angular/core';
import { SubProjectStoreService } from '../../../store/sub-project-store/sub-project-store.service';
import { SubProjectCreate } from '../../../core/model';

@Injectable()
export class SubProjectCreateFacadeService {
  constructor(private readonly common: SubProjectStoreService) {}

  create(subProject: SubProjectCreate): void {
    this.common.create(subProject);
  }
}
