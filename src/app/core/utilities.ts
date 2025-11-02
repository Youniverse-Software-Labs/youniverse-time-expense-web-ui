import { AbstractControl } from '@angular/forms';

export class Utilities {
  /*ERROR HANDLING*/
  // Show error message and log the error in both browser console and Angular CLI server console
  //  static showTypedActionErrorMessage(action: TypedAction<any>) {
  static showTypedActionErrorMessage(action: any) {
    const errorString = action?.type + '\n' + action?.error?.message;
    console.error(errorString);
    alert(errorString);
  }

  /*DATE AND TIME FORMATTING*/
  static getCurrentDate(): string {
    return this.toDateString(new Date());
  }

  static deepCopyArray(originalArray: any): any[] {
    return JSON.parse(JSON.stringify(originalArray));
  }

  static getFirstDayOfMonth(): string {
    // Get the current date
    const currentDate = new Date();
    const year = currentDate.getFullYear();
    const month = (currentDate.getMonth() + 1).toString().padStart(2, '0');
    const day = '01';
    return `${year}-${month}-${day}`;
  }

  static getFirstDayOfYear(): string {
    // Get the current date
    const currentDate = new Date();
    const year = currentDate.getFullYear();
    const month = '01';
    const day = '01';
    return `${year}-${month}-${day}`;
  }

  static getLastDayOfMonth(): string {
    const currentDate = new Date();
    const year = currentDate.getFullYear();
    const month = (currentDate.getMonth() + 1).toString().padStart(2, '0');
    const lastDay = new Date(year, currentDate.getMonth() + 1, 0)
      .getDate()
      .toString()
      .padStart(2, '0');
    return `${year}-${month}-${lastDay}`;
  }

  static getFirstDayOfLastMonth(): string {
    const now = new Date();
    const firstDayOfLastMonth = new Date(
      now.getFullYear(),
      now.getMonth() - 1,
      1
    );
    return this.formatDate(firstDayOfLastMonth);
  }

  static getLastDayOfLastMonth(): string {
    const now = new Date();
    const lastDayOfLastMonth = new Date(now.getFullYear(), now.getMonth(), 0); // Der 0. Tag des aktuellen Monats ist der letzte Tag des vorherigen Monats
    return this.formatDate(lastDayOfLastMonth);
  }

  static formatDate(date: Date): string {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
  }

  static formatAsTime(minutes: number | string) {
    const minutesNum =
      typeof minutes === 'string' ? parseInt(minutes, 10) : minutes;
    const hours = Math.floor(minutesNum / 60);
    const remainingMinutes = minutesNum % 60;

    const formattedHours = String(hours).padStart(2, '0');
    const formattedMinutes = String(remainingMinutes).padStart(2, '0');

    return `${formattedHours}:${formattedMinutes}`;
  }

  static computeDurationInHours(startTime: string, endTime: string) {
    const minutes = this.computeDurationInMinutes(startTime, endTime);
    const hours = Math.floor(minutes / 60);
    const remainingMinutes = minutes % 60;

    // Format hours and minutes as "hh:mm"
    const formattedHours = hours.toString().padStart(2, '0');
    const formattedMinutes = remainingMinutes.toString().padStart(2, '0');

    return `${formattedHours}h:${formattedMinutes}m`;
  }

  static computeDurationInMinutes(startTime: string, endTime: string) {
    const startHours = parseInt(startTime.split(':')[0]);
    const startMinutes = parseInt(startTime.split(':')[1]);
    const endHours = parseInt(endTime.split(':')[0]);
    const endMinutes = parseInt(endTime.split(':')[1]);

    // Calculate the duration in minutes
    const durationHours = endHours - startHours;
    const durationMinutes = endMinutes - startMinutes;
    return durationHours * 60 + durationMinutes;
  }

  static toDateString(currentDate: Date): string {
    const year = currentDate.getFullYear();
    const month = ('0' + (currentDate.getMonth() + 1)).slice(-2);
    const day = ('0' + currentDate.getDate()).slice(-2);
    return `${year}-${month}-${day}`;
  }

  static fromIsoToCustomLocaleDate(isoDate: string): string {
    const dateObj = new Date(isoDate);
    const day = dateObj.getUTCDate().toString().padStart(2, '0');
    const month = (dateObj.getUTCMonth() + 1).toString().padStart(2, '0');
    const year = dateObj.getUTCFullYear().toString();
    //Note: add appropriate localized variants, eg. yyyy-mm
    return `${day}.${month}.${year}`;
  }

  //(h)h:mm to minutes
  static toMinutes(time: string) {
    const [hours, minutes] = (time || '').split(':').map(Number);
    return isNaN(hours) || isNaN(minutes) ? 0 : hours * 60 + minutes;
  }

  //minutes to hh:mm
  static minutesToHHMM(inMinutes: number | string): string {
    const minutes =
      typeof inMinutes === 'string' ? parseInt(inMinutes, 10) : inMinutes;
    const newHours = Math.floor(minutes / 60)
      .toString()
      .padStart(2, '0');
    const newMinutes = (minutes % 60).toString().padStart(2, '0');
    return `${newHours}:${newMinutes}`;
  }

  //minutes to (h)h:mm
  static formatMinutes(
    inMinutes: number | string | undefined | null,
    withHourLabel = false,
    displayIfZero = '-'
  ): string {
    if (inMinutes == undefined || inMinutes == 0) return displayIfZero;
    let hourLabel = '';
    if (withHourLabel) hourLabel = ' h';
    const minutes =
      typeof inMinutes === 'string' ? parseInt(inMinutes, 10) : inMinutes;
    const hours = Math.floor(minutes / 60);
    const remainingMinutes = minutes % 60;
    if (minutes === 0) {
      return `0${hourLabel}`;
    }
    if (hours === 0) {
      return `0:${remainingMinutes.toString().padStart(2, '0')}${hourLabel}`;
    }
    if (remainingMinutes === 0) {
      return `${hours}${hourLabel}`;
    }
    if (Number.isNaN(hours)) return '-';
    return `${hours}:${remainingMinutes
      .toString()
      .padStart(2, '0')}${hourLabel}`;
  }

  /**
   * Compare only days of date1 <= date2 by deleting time values
   */
  static daysEarlierOrEqual(date1: Date, date2: Date): boolean {
    date1.setHours(0, 0, 0, 0);
    date2.setHours(0, 0, 0, 0);
    return date1 <= date2;
  }

  /**
   * Instant to date: ISO8601 from dateTime ('YYYY-MM-DDTHH:mm:ss.sssZ') to date ('YYYY-MM-DD')
   */
  static instantToDate(instant: string) {
    if (!instant || !instant.includes('T')) {
      return '0000-00-00';
    }
    return instant.split('T')[0];
  }

  /**
   * Date to instant: ISO8601 from date ('YYYY-MM-DD') to dateTime ('YYYY-MM-DDTHH:mm:ss.sssZ')
   */
  static dateToInstant(dateString: string) {
    return new Date(dateString).toISOString();
  }

  /*TEXT DATA*/
  static getEntityName(entityType: string, plural = false) {
    const name =
      {
        project: 'Projekt',
        customer: 'Kunde',
        subProject: 'Unterprojekt',
        projectMember: 'Mitarbeiter',
        company: 'Unternehmen',
      }[entityType] || '';

    return plural
      ? entityType === 'customer'
        ? name + 'n'
        : ['project', 'subProject'].includes(entityType)
        ? name + 'e'
        : name
      : name;
  }

  static formatDurationAsHours(minutes: number): string {
    const totalHours = (minutes / 60).toFixed(2);
    return `${totalHours} h`;
  }

  static formatDuration(minutes: number): string {
    const days = Math.floor(minutes / (24 * 60));
    const hours = Math.floor((minutes % (24 * 60)) / 60);
    const remainingMinutes = minutes % 60;

    // Format the values into "dd hh mm" format
    return `${days.toString().padStart(2, '0')}d ${hours
      .toString()
      .padStart(2, '0')}h ${remainingMinutes.toString().padStart(2, '0')}m`;
  }

  static parseDurationAndSetOnControl(
    inputValue: string,
    control: AbstractControl
  ) {
    const trimmedInput = inputValue.trim(); // Remove leading/trailing whitespace
    const matches = trimmedInput.match(/^(\d+)d\s*(\d+)h\s*(\d+)m$/);
    if (matches) {
      const days = parseInt(matches[1], 10);
      const hours = parseInt(matches[2], 10);
      const minutes = parseInt(matches[3], 10);

      if (!isNaN(days) && !isNaN(hours) && !isNaN(minutes)) {
        control.setValue(days * 24 * 60 + hours * 60 + minutes);
      } else {
        control.setValue(0);
      }
    } else {
      control.setValue(0);
    }
  }
}
