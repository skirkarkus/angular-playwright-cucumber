export class DateFormatter {
  /**
   * Formats a string like "08101999" to "08/10/1999".
   * @param input - String in DDMMYYYY format
   * @returns Formatted date string
   */
  static format(input: string): string {
    if (!/^\d{8}$/.test(input)) {
      throw new Error('Input must be 8 digits in DDMMYYYY format');
    }
    const day = input.slice(0, 2);
    const month = input.slice(2, 4);
    const year = input.slice(4, 8);
    return `${day}/${month}/${year}`;
  }
}

