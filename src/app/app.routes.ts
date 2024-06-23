import { RouterModule, Routes } from '@angular/router';
import { NgModule } from '@angular/core';
import { TaskListComponent } from './task-list/task-list.component';
import { TabGroupBasicComponent } from './tab-group-basic/tab-group-basic.component';
import { CalendarComponent } from './calendar/calendar.component';
import { TableFilteringComponent } from './table-filtering/table-filtering.component';

export const routes: Routes = [
    {component: TabGroupBasicComponent, path: ''},
    {component: TaskListComponent, path: 'tasks'},
    {component: CalendarComponent, path: 'calen'},
    {component: TableFilteringComponent, path: 'filter'}
];

@NgModule({
    imports: [RouterModule.forRoot(routes)],
    exports: [RouterModule]
})

export class AppRoutesModule{}
