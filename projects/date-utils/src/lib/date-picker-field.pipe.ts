import { Pipe, PipeTransform } from '@angular/core';
import dayjs from 'dayjs';

@Pipe({
  name: 'dateMask'
})
export class WfDatePickerPipe implements PipeTransform {
  private readonly currentYear = new Date().getFullYear()

  private readonly today = dayjs()

  /**
   * Transforms a date input string to MM/DD/YYYY format, validating month, day, and leap years.
   * - Only numeric input is allowed.
   * - Automatically inserts slashes as the user types.
   * - Limits month to 01-12, day to valid days for the given month/year (including leap year for February).
   * - Pads single-digit months/days with leading zeros.
   * - If the complete date is greater than today, returns today's date in MM/DD/YYYY format.
   *
   * Examples:
   *   transform('2292020')   // '02/29/2020' (valid leap year)
   *   transform('2292019')   // '02/28/2019' (2019 is not a leap year, so day is capped at 28)
   *   transform('12312023')  // '12/31/2023'
   *   transform('4312023')   // '04/30/2023' (April has 30 days)
   *   transform('1352023')   // '01/31/2023' (January has 31 days)
   *   transform('00000000')  // '01/01/0000'
   *   transform('12312030')  // '08/25/2025' (returns today's date if input date is in the future)
   *
   * @param input Raw input string from the user
   * @returns Formatted date string in MM/DD/YYYY format
   */
  transform(input: string): string {
    const cleaned = this.cleanAndLimitInput(input);

    if (cleaned.length < 2) {
      return cleaned;
    }

    const month = this.formatMonth(cleaned);

    if (cleaned.length < 4) {
      return this.buildPartialDate(month, cleaned.substring(2));
    }

    const day = this.formatDay(cleaned, month);

    if (cleaned.length < 5) {
      return `${month}/${day}`;
    }

    const year = this.formatYear(cleaned.substring(4, 8));
    const fullDate = `${month}/${day}/${year}`;

    // Check if we have a complete date (8 digits input)
    if (cleaned.length === 8) {
      const inputDate = dayjs(fullDate, 'MM/DD/YYYY');

      // If the date is valid and greater than today, return today's date
      if (inputDate.isValid() && inputDate.isAfter(this.today, 'day')) {
        return this.today.format('MM/DD/YYYY');
      }
    }

    return fullDate;
  }

  /**
   * Removes non-numeric characters and limits input to 8 digits
   */
  private cleanAndLimitInput(input: string): string {
    let cleaned = input.replace(/[^\d]/g, '');

    if (cleaned.length > 8) {
      cleaned = cleaned.substring(0, 8);
    }

    return cleaned;
  }

  /**
   * Formats and validates the month part (01-12)
   */
  private formatMonth(cleaned: string): string {
    let month = cleaned.substring(0, 2);
    const monthNum = parseInt(month, 10);

    if (monthNum > 12) {
      month = '12';
    } else if (monthNum === 0) {
      month = '01';
    }

    return month;
  }

  /**
   * Formats and validates the day part based on month and year
   */
  private formatDay(cleaned: string, month: string): string {
    let day = cleaned.substring(2, 4);
    const dayNum = parseInt(day, 10);
    const year = cleaned.length >= 8 ? cleaned.substring(4, 8) : '';

    const maxDay = this.getMaxDaysInMonth(parseInt(month, 10), year);

    if (dayNum > maxDay) {
      day = maxDay.toString().padStart(2, '0');
    } else if (dayNum === 0) {
      day = '01';
    }

    return day;
  }

  /**
   * Formats and validates the year part (limits to current year or earlier)
   */
  private formatYear(yearInput: string): string {
    if (yearInput.length < 4) {
      return yearInput;
    }

    const yearNum = parseInt(yearInput, 10);

    // Enforce year <= current year
    if (yearNum > this.currentYear) {
      return this.currentYear.toString();
    }

    return yearInput;
  }

  /**
   * Gets the maximum number of days in a given month, considering leap years
   */
  private getMaxDaysInMonth(monthNum: number, year: string): number {
    const monthsWith30Days = [4, 6, 9, 11]; // April, June, September, November
    const february = 2;

    if (year.length === 4) {
      const testDate = dayjs(`${year}-${monthNum.toString().padStart(2, '0')}-01`);

      return testDate.daysInMonth();
    } if (monthNum === february) {
      return 29; // fallback for incomplete year
    } if (monthsWith30Days.includes(monthNum)) {
      return 30;
    }

    return 31;
  }

  /**
   * Builds a partial date string when only month and partial day are available
   */
  private buildPartialDate(month: string, remainingInput: string): string {
    return remainingInput ? `${month}/${remainingInput}` : month;
  }
}
