import { Given, When, Then } from '@cucumber/cucumber';
import { expect } from '@playwright/test';
import { WfDatePickerPipe } from 'projects/date-utils/src/lib/date-picker-field.pipe';

let inputDate: string;
let formattedDate: string;

Given('Date typed : {string}', (date: string) => {
  inputDate = date;
});

When('I ask for a formatted date', () => {
  const datePickerPipe = new WfDatePickerPipe();

  formattedDate = datePickerPipe.transform(inputDate);
});

Then('I should be told {string}', (expected: string) => {
  expect(formattedDate).toBe(expected);
});
