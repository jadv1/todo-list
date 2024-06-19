import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CalendarComponent } from './calendar.component';
import {BrowserAnimationsModule} from '@angular/platform-browser/animations'; //<-- Makes the elements not visible
import { MatSlideToggleModule } from '@angular/material/slide-toggle';
import {MatDialogModule} from '@angular/material/dialog';
import {MatTableModule} from '@angular/material/table';
import {RouterModule} from '@angular/router';




@NgModule({
  declarations: [
    CalendarComponent
  ],
  imports: [
    CommonModule, 
    // BrowserAnimationsModule,
    MatSlideToggleModule,
    MatDialogModule,
    MatTableModule,
    RouterModule
  ],
  exports:[CalendarComponent]  
})
export class CalendarModule { }
