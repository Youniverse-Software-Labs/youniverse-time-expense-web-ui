import { ChangeDetectionStrategy, Component } from '@angular/core';
import { Observable } from 'rxjs';
import { Store } from '@ngrx/store';
import { CommonModule } from '@angular/common';
import { PushPipe } from '@ngrx/component';
import { SpinnerService } from './spinner.service';

@Component({
  selector: 'tec-spinner',
  templateUrl: './spinner.component.html',
  styleUrls: ['./spinner.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  standalone: true,
  imports: [CommonModule, PushPipe],
})
export class SpinnerComponent {
  loading$: Observable<boolean>;

  constructor(private store: Store, private spinnerService: SpinnerService) {
    this.loading$ = this.spinnerService.getCombinedLoadingObservable();
  }
}
