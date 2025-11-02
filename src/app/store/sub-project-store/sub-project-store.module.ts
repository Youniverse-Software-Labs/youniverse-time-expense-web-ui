import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { StoreModule } from '@ngrx/store';
import * as fromSubProject from './sub-project.reducer';
import { EffectsModule } from '@ngrx/effects';
import { SubProjectEffects } from './sub-project.effects';

@NgModule({
  declarations: [],
  imports: [
    CommonModule,
    StoreModule.forFeature(
      fromSubProject.subProjectFeatureKey,
      fromSubProject.reducer
    ),
    EffectsModule.forFeature([SubProjectEffects]),
  ],
})
export class SubProjectStoreModule {}
