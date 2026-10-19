import { Component, OnInit } from '@angular/core';

@Component({
    selector: 'app-calendar',
    // standalone: true,
    // imports: [],
    templateUrl: './calendar.component.html',
    styleUrl: './calendar.component.css',
    standalone: false
})
export class CalendarComponent implements OnInit {
  
  constructor(){}

  ngOnInit(): void {   
  }
  
  seletedDate=new Date();

}
