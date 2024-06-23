import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'task-list',
  templateUrl: './task-list.component.html',
  styleUrl: './task-list.component.css'
})
export class TaskListComponent implements OnInit {
 
  constructor(private route: ActivatedRoute){}

  ngOnInit(): void{
    this.initDesa() ;
    var date: Date = new Date(this.route.snapshot.params['date']);
    // console.log(date);
  }
  
  tasks: Task[]=[];
  desa = ["jugo", "leche", "jugo", "Yogurt", "leche", "jugo",  "Yogurt"]  
  week = ["Sábado", "Domingo", "Lunes", "martes", "miércoles", "jueve",  "viernes"] 
  fecha = []
  fecha2 = []
  todaydate: number=0;

  initDesa(){   
    this.todaydate=(new Date()).getDate();
    
    let days = 0; 
    while(days<15){   
      for (let index = 0; index < this.desa.length; index++) {    
        this.tasks[days] = new Task(this.desa[index])        
        this.tasks[days].fecha=(days+15)+"-junio";
        this.tasks[days].fecha2=(days+15);
        this.tasks[days].week=this.week[index];

        days++;
        if(30<days+15)
          break;
      }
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

