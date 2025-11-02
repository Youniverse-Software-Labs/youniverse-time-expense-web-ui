import { Component } from '@angular/core';
import { HolidaysComponent } from '../holidays/holidays.component';

@Component({
  selector: 'tec-holidays-manage',
  templateUrl: './holidays-manage.component.html',
  styleUrls: ['./holidays-manage.component.scss'],
  imports: [HolidaysComponent],
  standalone: true,
})

/*
 Wrapper component for admin holidays-manage
 */
export class HolidaysManageComponent {}
