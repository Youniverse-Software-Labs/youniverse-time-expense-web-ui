import { NgModule } from '@angular/core';
import { StoreModule } from '@ngrx/store';
import * as fromUser from './user.reducer';

@NgModule({
  imports: [StoreModule.forFeature(fromUser.userFeatureKey, fromUser.reducer)],
})
export class UserStoreModule {}
