import { formatDate } from '@angular/common';
import { Component, OnInit, ChangeDetectionStrategy } from '@angular/core';
import { ActivatedRoute } from '@angular/router';

@Component({
    selector: 'task-list',
    templateUrl: './task-list.component.html',
    styleUrl: './task-list.component.css',
    changeDetection: ChangeDetectionStrategy.Eager,
    standalone: false
})
export class TaskListComponent implements OnInit {
 
  constructor(private route: ActivatedRoute){}

  ngOnInit(): void{
    this.initDesa() ;
    var date: Date = new Date(this.route.snapshot.params['date']);
    // console.log(this.dateGen());
  }
  
  tasks: Task[]=[];
  brkfast = ["jugo", "Yogurt", "leche", "Yogurt", "jugo", "jugo",  "leche"]  
  indxbfst=4;
  fecha = []
  fecha2 = []
  todaydate: number=0;
  dayOwk: Date | undefined;

  initDesa(){   
    this.todaydate=(new Date()).getDate();    
    this.dayOwk=new Date(this.dateGen());    
    let days = 0;     

    //Setting day param (last one) to 0 means one day less than first day of the month which is last day of the previous month.
    var lastDayOfMonth = new Date(this.dayOwk.getFullYear(), this.dayOwk.getMonth()+1, 0);    
    let nd=lastDayOfMonth.getDate()//lastDayOfMonth.getDay();
    let index = 0;
    let brkfastliquid="";
    let dtfmtdate = 'dd - MMMM';
    let dtfmtday = 'EEEE';
    while(days<nd){   
      // for (let index = 5; index < this.desa.length; index++) 
        
      while(index <this.brkfast.length){    
        //Making first letter uppercase and the rest lowercase.
        brkfastliquid=this.brkfast[this.indxbfst][0].toUpperCase()+this.brkfast[this.indxbfst].substring(1, this.brkfast[this.indxbfst].length).toLowerCase();

        this.tasks[days] = new Task(brkfastliquid);        
        if(formatDate(this.dayOwk,dtfmtdate,'en').substring(5,8)==="May"){//Para los meses de mayo (algunos dispositivos muestran mayonesa)
          this.tasks[days].fecha=formatDate(this.dayOwk,dtfmtdate,'en').substring(0,4) + " mayo";          
        }
        else{
          this.tasks[days].fecha=formatDate(this.dayOwk,dtfmtdate,'es');
        }
        this.tasks[days].fecha2=this.dayOwk.getDate(); 
        this.tasks[days].week=formatDate(this.dayOwk,dtfmtday,'es');
        this.dayOwk.setDate(this.dayOwk.getDate() + 1);            
        
        
        
        days++;
        if(days>nd-1)
          break;
        index++;

        //Going through the array of breakfast.
        if(this.indxbfst<this.brkfast.length-1){
          this.indxbfst++;          
        }
        else{
          this.indxbfst=0;
        }
        
      }
      index=0;      
    }
  }

  add(newTask: string){
    this.tasks.push(new Task(newTask))
  }

  remove(existingTask: Task){
    var userConfirmed = confirm(`Are you sure? "${existingTask.title}"`)
    if(userConfirmed){
      this.tasks = this.tasks.filter (task => task != existingTask);  
    }
    //this.tasks.push(existingTask)
  }

  dateGen():string{
    let tmpdt=new Date();
    let tmpdtformat = 'yyyy.MM';    
    return formatDate(tmpdt,tmpdtformat,'es')+'.01'; // e.g.: --> '2025.03.01'
  }

}

class Task {
  public isDone = false;
  public fecha:any;
  public fecha2:any;
  public week:any;

  constructor (public title: string){}

  toggleIsDone(){
    this.isDone = !this.isDone;
  }

}

