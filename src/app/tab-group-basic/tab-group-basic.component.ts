import { Component, ChangeDetectionStrategy } from '@angular/core';

@Component({
    selector: 'app-tab-group-basic',
    templateUrl: './tab-group-basic.component.html',
    styleUrl: './tab-group-basic.component.css',
    changeDetection: ChangeDetectionStrategy.Eager,
    standalone: false
})
export class TabGroupBasicComponent {
  ngOnInit(): void {   
    // var ae = $('<a/>', {text: 'Hi!', href: '/filter'});
    // $('#buttonmenu').append(ae);    
  }
  labNormGe = 'NORMAs GENERALES'.toUpperCase();  
  labComida = 'COMIDA'.toUpperCase();  
  labAlmCom = 'ALMUERZO y COMIDA'.toUpperCase();
  labDesa = 'DESAYUNO'.toUpperCase();  
}
