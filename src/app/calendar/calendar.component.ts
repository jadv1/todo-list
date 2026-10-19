import { Component, OnInit, ChangeDetectionStrategy } from '@angular/core';

@Component({
    selector: 'app-calendar',
    // standalone: true,
    // imports: [],
    templateUrl: './calendar.component.html',
    styleUrl: './calendar.component.css',
    changeDetection: ChangeDetectionStrategy.Eager,
    standalone: false
})
export class CalendarComponent implements OnInit {
  
  constructor(){}

  ngOnInit(): void {   
  }
  
  seletedDate=new Date();

}
