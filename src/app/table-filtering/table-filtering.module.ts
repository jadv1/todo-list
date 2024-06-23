import { LOCALE_ID, NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TableFilteringComponent } from './table-filtering.component';
import {MatInputModule} from '@angular/material/input';
import {MatFormFieldModule} from '@angular/material/form-field';
import { MatTableModule } from '@angular/material/table';
import { RouterModule } from '@angular/router';



@NgModule({
  declarations: [TableFilteringComponent],
  // Aqui usas el nombre que hayas colocado al locale, en este caso es-Ar o pt o en, etc
  providers: [ { provide: LOCALE_ID, useValue: 'es' } ],
  exports: [TableFilteringComponent],
  imports: [
    CommonModule, 
    MatFormFieldModule, 
    MatInputModule,
    MatTableModule,   
    RouterModule
  ]
})
export class TableFilteringModule { }
