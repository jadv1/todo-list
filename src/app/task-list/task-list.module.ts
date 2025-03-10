import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TaskListComponent } from './task-list.component'; 
import {RouterModule} from '@angular/router';
import { GeneralRulesModule } from '../general-rules/general-rules.module';



@NgModule({
  declarations: [
    TaskListComponent    
  ],
  imports: [
    CommonModule,
    RouterModule,  
    GeneralRulesModule
  ],
  exports:[TaskListComponent]  
})
export class TaskListModule { }
