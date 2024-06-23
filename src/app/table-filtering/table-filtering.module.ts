import { LOCALE_ID, NgModule, ChangeDetectionStrategy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TableFilteringComponent } from './table-filtering.component';
import {MatInputModule} from '@angular/material/input';
import {MatFormFieldModule} from '@angular/material/form-field';
import { MatTableModule } from '@angular/material/table';
import { RouterModule } from '@angular/router';
import { MatIconModule } from '@angular/material/icon';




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
    RouterModule,
    MatIconModule
  ]  
})
export class TableFilteringModule { }
