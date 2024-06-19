import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TabGroupBasicComponent } from './tab-group-basic.component';

describe('TabGroupBasicComponent', () => {
  let component: TabGroupBasicComponent;
  let fixture: ComponentFixture<TabGroupBasicComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TabGroupBasicComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TabGroupBasicComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
