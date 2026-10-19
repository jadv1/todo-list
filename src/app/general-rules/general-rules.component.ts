import { formatDate } from '@angular/common';
import { Component, ChangeDetectionStrategy } from '@angular/core';

@Component({
    selector: 'app-general-rules',
    templateUrl: './general-rules.component.html',
    styleUrl: './general-rules.component.css',
    changeDetection: ChangeDetectionStrategy.Eager,
    standalone: false
})
export class GeneralRulesComponent{  
  
  constructor(){
    this.toca=this.toggleTocaCalcio();
  }
  
  seletedDate=new Date();
  public f1 = "";
  public prevdate = "";
  public f2 = "";
  public ftmp = "";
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
    // "¡Mover a gladys cada 2 horas de una silla a otra!",
    "Ponerle las íntimas de día y los pañales por la noche",    
  ]
  

  toggleTocaCalcio(){
    var toca=false;
    let dtformat = 'dd - MMMM';
    let datecol = new Date('2024.09.02');
    this.f2 = formatDate(this.seletedDate,dtformat,'es');
    this.ftmp = formatDate(this.seletedDate,dtformat,'en');

    let found = false;
    let i = 0;
    while(!found){      
      this.f1 = formatDate(datecol,dtformat,'es')
      if (this.f1==this.f2){//Comparing the format is cleaner than comparing date, month and year.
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

    if(this.ftmp.substring(5,8)==="May"){//Para los meses de mayo (algunos dispositivos muestran mayonesa)
      this.f1=this.ftmp.substring(0,4) + " mayo";
      this.f2=this.ftmp.substring(0,4) + " mayo";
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
