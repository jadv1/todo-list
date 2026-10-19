import { Component, ChangeDetectionStrategy } from '@angular/core';
import { RouterOutlet } from '@angular/router';

import { TaskListModule } from './task-list/task-list.module'; 
import { CalendarModule } from './calendar/calendar.module';
import { MatSlideToggleModule } from '@angular/material/slide-toggle';
import {MatDialogModule} from '@angular/material/dialog';
import {MatTableModule} from '@angular/material/table';
import { TabGroupBasicModule } from './tab-group-basic/tab-group-basic.module';
import $ from 'jquery';


@Component({
    selector: 'app-root',
    imports: [
    RouterOutlet,
    TaskListModule,
    CalendarModule,
    MatSlideToggleModule,
    MatDialogModule,
    MatTableModule,
    TabGroupBasicModule
],
    templateUrl: './app.component.html',
    changeDetection: ChangeDetectionStrategy.Eager,
    styleUrl: './app.component.css'
})

export class AppComponent {
  title = 'todo-list';

}
