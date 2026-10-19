import { ComponentFixture, TestBed } from '@angular/core/testing';
import { test, expect } from '@playwright/test';

import { ComidaComponent } from './comida.component';

test.describe('ComidaComponent', () => {
  let component: ComidaComponent;
  let fixture: ComponentFixture<ComidaComponent>;

  test.beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ComidaComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ComidaComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  test('should create', () => {
    expect(component).toBeTruthy();
  });
});
