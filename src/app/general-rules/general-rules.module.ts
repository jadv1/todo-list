import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { GeneralRulesComponent } from './general-rules.component';



@NgModule({
  declarations: [GeneralRulesComponent],
  imports: [
    CommonModule    
  ],
  exports:[GeneralRulesComponent] 
})
export class GeneralRulesModule { }
