import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TableFilteringComponent } from './table-filtering.component';
import {MatInputModule} from '@angular/material/input';
import {MatFormFieldModule} from '@angular/material/form-field';
import { MatTableModule } from '@angular/material/table';



@NgModule({
  declarations: [TableFilteringComponent],
  exports: [TableFilteringComponent],
  imports: [
    CommonModule, 
    MatFormFieldModule, 
    MatInputModule,
    MatTableModule 

  ]
})
export class TableFilteringModule { }
