import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ComidaComponent } from './comida.component';



@NgModule({
  declarations: [ComidaComponent],
  imports: [
    CommonModule
  ],
  exports:[ComidaComponent] 
})
export class ComidaModule { }
