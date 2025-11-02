import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { StoreModule } from '@ngrx/store';
import * as fromProjectMember from './project-member.reducer';
import { EffectsModule } from '@ngrx/effects';
import { ProjectMemberEffects } from './project-member.effects';
import { CSVDataViewerComponent } from '../../view/csv-download-component/csv-data-viewer-component';

@NgModule({
  declarations: [CSVDataViewerComponent],
  imports: [
    CommonModule,
    StoreModule.forFeature(
      fromProjectMember.projectMemberFeatureKey,
      fromProjectMember.reducer
    ),
    EffectsModule.forFeature([ProjectMemberEffects]),
  ],
  exports: [CSVDataViewerComponent],
})
export class ProjectMemberStoreModule {}
