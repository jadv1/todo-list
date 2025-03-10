import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TabGroupBasicComponent } from './tab-group-basic.component';
import {MatTabsModule} from '@angular/material/tabs';
import { TaskListModule } from "../task-list/task-list.module";
import { CalendarModule } from "../calendar/calendar.module";
import { TableFilteringModule } from "../table-filtering/table-filtering.module";
import { RouterModule } from '@angular/router';
import { GeneralRulesModule } from '../general-rules/general-rules.module';
import { ComidaModule } from '../comida/comida.module';




@NgModule({
    declarations: [TabGroupBasicComponent],
    exports: [TabGroupBasicComponent],
    imports: [
        CommonModule,
        MatTabsModule,
        TaskListModule,
        CalendarModule,
        TableFilteringModule,   
        RouterModule,
        GeneralRulesModule,
        ComidaModule
    ]
})
export class TabGroupBasicModule { }
