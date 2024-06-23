import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TabGroupBasicComponent } from './tab-group-basic.component';
import {MatTabsModule} from '@angular/material/tabs';
import { TaskListModule } from "../task-list/task-list.module";
import { CalendarModule } from "../calendar/calendar.module";
import { TableFilteringModule } from "../table-filtering/table-filtering.module";
import { RouterModule } from '@angular/router';




@NgModule({
    declarations: [TabGroupBasicComponent],
    exports: [TabGroupBasicComponent],
    imports: [
        CommonModule,
        MatTabsModule,
        TaskListModule,
        CalendarModule,
        TableFilteringModule,   
        RouterModule
    ]
})
export class TabGroupBasicModule { }
