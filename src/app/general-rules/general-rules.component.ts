import { formatDate } from '@angular/common';
import { Component } from '@angular/core';

@Component({
  selector: 'app-general-rules',  
  templateUrl: './general-rules.component.html',
  styleUrl: './general-rules.component.css'
})
export class GeneralRulesComponent{  
  
  constructor(){
    this.toca=this.toggleTocaCalcio();
  }
  
  seletedDate=new Date();
  public f1 = "";
  public prevdate = "";
  public f2 = "";
  public toca:boolean;
  
  rutinas = [
    "Suministrar medicamentos (Amlo. y multivitaminas)",    
    "Pasados 30min-40min Tomar la presión",
    "Bañarla",
    "Dar desayuno",
    "Ponerla a coger sol por la mañana",
    "Realizar actividades congnitivas",
    "Ponerle música",
    "Estimularla a que camine con el andador.",    
    "¡Mover a gladys cada 2 horas de una silla a otra!",
    "Ponerle las íntimas de día y los pañales por la noche",    
  ]
  

  toggleTocaCalcio(){
    var toca=false;
    let dtformat = 'dd - MMMM';
    let datecol = new Date('2024.09.02');
    this.f2 = formatDate(this.seletedDate,dtformat,'es');
    let found = false;
    let i = 0;
    while(!found){      
      this.f1 = formatDate(datecol,dtformat,'es')
      if (this.f1==this.f2){//Comparing the format is cleaner that comparing date, month and year.
        found=true;        
      }
      datecol=this.addDays(datecol, 1);
      i++;
    }
    this.f1 = formatDate(datecol,dtformat,'es');
    datecol=this.addDays(datecol, -2);
    this.prevdate = formatDate(datecol,dtformat,'es');

    if(i%2==0){
      toca = true;
    }
    
    return toca;
  }

  //Adding n number of days to a date.
  public addDays(date: Date, n: number) {
    const newDate = new Date(date);
    newDate.setDate(date.getDate() + n);
    return newDate;
  }
}
