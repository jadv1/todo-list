import { ComponentFixture, TestBed } from '@angular/core/testing';

import { GeneralRulesComponent } from '../src/app/general-rules/general-rules.component';
import { test, expect, chromium } from '@playwright/test';

test('TC_Tiene title', async ({ page }) => {
  await page.goto('https://uajadv.ddns.net:8080');

  
  const title1 = page.getByRole('heading', { name: 'NORMAS GENERALES' })
  
  //Using the "slowMo" option to slow down execution
  await chromium.launch({ headless: false, slowMo: 100 });

  // Expect a title "to contain" a substring.
  await expect(title1).toHaveText(/NORMAS GENERALE/);
  await page.screenshot({path: "tests/screenshot.png", fullPage: true})
});

test('TC_tabs', async ({ page }) => {
  await page.goto('https://uajadv.ddns.net:8080');
  await page.getByRole('heading', { name: 'NORMAS GENERALES' }).click();
  await page.getByRole('tab', { name: 'COMIDA', exact: true }).click();
  await page.pause();
  await page.getByRole('tab', { name: 'ALMUERZO Y COMIDA' }).click();
  await page.getByRole('tab', { name: 'DESAYUNO' }).click();
  await page.getByRole('tab', { name: 'NORMAS GENERALES' }).click();
  await page.getByRole('tab', { name: 'COMIDA', exact: true }).click();
  await page.getByRole('tab', { name: 'ALMUERZO Y COMIDA' }).click();
  await page.getByRole('link', { name: 'MAXIMIZA' }).click();
  await page.getByRole('link', { name: 'IR A INICIO' }).click();
  await expect(page.getByRole('heading', { name: 'Dra. Roxina' })).toHaveText(/Dra\. Roxina/);  
});
// describe('GeneralRulesComponent', () => {
//   let component: GeneralRulesComponent;
//   let fixture: ComponentFixture<GeneralRulesComponent>;

//   beforeEach(async () => {
//     await TestBed.configureTestingModule({
//       imports: [GeneralRulesComponent]
//     })
//     .compileComponents();

//     fixture = TestBed.createComponent(GeneralRulesComponent);
//     component = fixture.componentInstance;
//     fixture.detectChanges();
//   });

//   it('should create', () => {
//     expect(component).toBeTruthy();
//   });
// });
