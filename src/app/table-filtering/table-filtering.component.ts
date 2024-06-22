import { Component } from '@angular/core';
import {MatTableDataSource} from '@angular/material/table';
import {DatePipe, formatDate, registerLocaleData} from '@angular/common';
import localeEs from '@angular/common/locales/es';

registerLocaleData(localeEs, 'es');

export interface PeriodicElement {
  fecha: string;
  menu: string[];
  sopas: string[];
  guarni: string[];
  ppcpl: string[];
  salad: string[];
}

function addDataInit(){
  let datecol = new Date('2024.06.18');
  var ELEMENT_DATA: PeriodicElement[]=new Array();

  

  var lunch: {sp: string, guar: string, pp: string, ens: string} [] = [
    {sp: 'f. negros', guar: 'arroz', pp: 'bonito', ens: 'boniato'},
    {sp: 'f. negros', guar: 'arroz', pp: 'bonito', ens: 'boniato'}
  ];

  var diner: {sp: string, guar: string, pp: string, ens: string} [] = [
    {sp: 'f. negros', guar: 'arroz', pp: 'bonito', ens: 'boniato'},
    {sp: 'f. negros', guar: 'arroz', pp: 'bonito', ens: 'boniato'}
  ];

  

  for (let i = 0; i < lunch.length; i++) {    
    ELEMENT_DATA[i]={
      fecha: formatDate((new Date().setDate(datecol.getDate()+i)), 'dd-MMM', 'es'), 
      menu: [
        'almuerzo',
        'comida'], 
      sopas: [
        lunch[i].sp,
        diner[i].sp],         
      guarni: [
        lunch[i].guar,
        diner[i].guar],  
      ppcpl: [
        lunch[i].pp,
        diner[i].pp],  
      salad: [
        lunch[i].ens,
        diner[i].ens]
    }
  }

  
  return ELEMENT_DATA;
}


@Component({
  selector: 'app-table-filtering',  
  templateUrl: './table-filtering.component.html',
  styleUrl: './table-filtering.component.css',
  providers: [DatePipe]
})
export class TableFilteringComponent {
  displayedColumns: string[] = ['fecha', 'menu', 'sopas', 'guarnicn', 'ppcpl',  'salad'];

  dataSource = new MatTableDataSource(addDataInit());    
  
  getDate(){
    var dateCol=new Date('2024.06.18');
    console.log(dateCol);
  }

  applyFilter(event: Event) {
    const filterValue = (event.target as HTMLInputElement).value;
    this.dataSource.filter = filterValue.trim().toLowerCase();
  }

}

