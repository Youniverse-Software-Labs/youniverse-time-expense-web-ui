import { Component, EventEmitter, Input, Output } from '@angular/core';
import { CommonModule, DatePipe } from '@angular/common';
import { Utilities } from '../../core/utilities';

@Component({
  selector: 'tec-time-sheet-calendar',
  templateUrl: './time-sheet-calendar.component.html',
  styleUrls: ['./time-sheet-calendar.component.scss'],
  standalone: true,
  imports: [CommonModule, DatePipe],
})
export class TimeSheetCalendarComponent {
  @Input() title = 'Arbeitszeit Kalender';
  @Input() highlightedRed: Date[] = [];
  @Input() highlightedGreen: Date[] = [];
  @Input() highlightedBlue: Date[] = [];
  @Input() highlightedNationalHolidays: Date[] = [];
  daysInWeek: string[] = ['Mo', 'Di', 'Mi', 'Do', 'Fr', 'Sa', 'So'];
  currentDate!: Date;
  @Output() dayClicked: EventEmitter<Date> = new EventEmitter<Date>();
  @Output() monthChanged: EventEmitter<Date> = new EventEmitter<Date>();

  @Input()
  set setCurrentDate(value: string) {
    this.currentDate = new Date(value);
  }
  weeksInMonth(): Date[][] {
    const year = this.currentDate.getFullYear();
    const month = this.currentDate.getMonth();
    const weeks: Date[][] = [];
    const firstDayOfMonth = new Date(year, month, 1);
    const lastDayOfMonth = new Date(year, month + 1, 0);

    let currentWeek: Date[] = [];
    const currentDay = new Date(firstDayOfMonth);

    // Adjust the initial assignment of currentWeek based on the first day of the month's day of the week
    let dayOfWeek = (firstDayOfMonth.getDay() + 6) % 7; // Convert Sunday (0) to Monday (6)
    for (let i = 0; i < dayOfWeek; i++) {
      const prevMonthDay = new Date(firstDayOfMonth);
      prevMonthDay.setDate(prevMonthDay.getDate() - (dayOfWeek - i));
      currentWeek.push(prevMonthDay);
    }

    while (currentDay <= lastDayOfMonth) {
      currentWeek.push(new Date(currentDay));
      currentDay.setDate(currentDay.getDate() + 1);

      if (currentDay.getDay() === 1) {
        weeks.push(currentWeek);
        currentWeek = [];
      }
    }

    // Adjust the final week with dates from the next month
    dayOfWeek = currentDay.getDay(); // Day of the week of the last day in the current month
    if (dayOfWeek !== 1) {
      for (let i = dayOfWeek; i < 7 && currentWeek.length < 7; i++) {
        const nextMonthDay = new Date(currentDay);
        nextMonthDay.setDate(nextMonthDay.getDate() + (i - dayOfWeek));
        currentWeek.push(nextMonthDay);
      }
    }

    if (currentWeek.length > 0) {
      weeks.push(currentWeek);
    }

    return weeks;
  }

  isCurrentMonth(date: Date): boolean {
    return date.getMonth() === this.currentDate.getMonth();
  }

  isSelectedDay(day: Date): boolean {
    // dates are with timezone and we dont want that here we use string conparison
    return (
      Utilities.toDateString(day) === Utilities.toDateString(this.currentDate)
    );
  }

  onDayClick(day: Date): void {
    this.currentDate = day;
    this.dayClicked.emit(day);
  }

  changeMonth(number: number) {
    this.currentDate = new Date(
      this.currentDate.getFullYear(),
      this.currentDate.getMonth() + number,
      1
    );
    this.monthChanged.emit(this.currentDate);
  }

  isWeekEnd(day: Date) {
    return day.getDay() === 0 || day.getDay() === 6;
  }

  isHighlighted(date: Date, data: Date[]): boolean {
    return data.some(
      highlightedDate =>
        Utilities.toDateString(highlightedDate) === Utilities.toDateString(date)
    );
  }
}
