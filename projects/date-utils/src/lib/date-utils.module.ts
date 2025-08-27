import { NgModule } from '@angular/core';
import { DateUtilsComponent } from './date-utils.component';
import { WfDatePickerPipe } from './date-picker-field.pipe';

@NgModule({
  declarations: [
    DateUtilsComponent,
    WfDatePickerPipe,
  ],
  imports: [
  ],
  exports: [
    DateUtilsComponent,
    WfDatePickerPipe,
  ],
})
export class DateUtilsModule { }
