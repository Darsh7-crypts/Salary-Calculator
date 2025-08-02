import { ComponentFixture, TestBed } from '@angular/core/testing';
import { AppComponent } from './app.component';

describe('AppComponent', () =>
{
  let component: AppComponent;
  let fixture: ComponentFixture<AppComponent>;

  beforeEach(() =>
  {
    TestBed.configureTestingModule({
      declarations: [AppComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(AppComponent);
    component = fixture.componentInstance;
  });

  it('should create the app', () =>
  {
    expect(component).toBeTruthy();
  });

  it('should calculate salary correctly for the first scenario', () =>
  {
    component.basic = 10000;
    component.hra = 5000;
    component.allowance = 3000;
    component.daysWorked = 20;

    component.calculateSalary();
    const expectedTaxAmount = 0;
    const expectedGrossSalary = (component.basic + component.hra + component.allowance) * component.daysWorked * 12;
    expect(Number(component.grossSalary)).toEqual(expectedGrossSalary);
    expect(Number(component.taxAmount)).toEqual(expectedTaxAmount);
    expect(Number(component.netSalary)).toEqual(Number(component.grossSalary));
    expect(component.showResult).toBeTruthy();
  });

  it('should calculate salary correctly for the second scenario', () =>
  {
    component.basic = 1000;
    component.hra = 100;
    component.allowance = 500;
    component.daysWorked = 20;

    component.calculateSalary();
    const expectedGrossSalary = (component.basic + component.hra + component.allowance) * component.daysWorked * 12;
    expect(Number(component.grossSalary)).toEqual(expectedGrossSalary);
    expect(Number(component.taxAmount)).toEqual((Number(component.grossSalary) - 300000) / 10);
    expect(Number(component.netSalary)).toEqual(Number(component.grossSalary) - Number(component.taxAmount));
    expect(component.showResult).toBeTruthy();
  });

  it('should calculate salary correctly for the third scenario', () =>
  {
    component.basic = 2000;
    component.hra = 200;
    component.allowance = 1000;
    component.daysWorked = 20;

    component.calculateSalary();
    const expectedGrossSalary = (component.basic + component.hra + component.allowance) * component.daysWorked * 12;
    const slab10Percent = 20000;
    const slab20Percent = (Number(component.grossSalary) - 500000) * 0.2;
    const expectedTaxAmount = slab10Percent + slab20Percent;
    expect(Number(component.taxAmount)).toEqual(expectedTaxAmount);
    expect(Number(component.grossSalary)).toEqual(expectedGrossSalary);
    expect(Number(component.netSalary)).toEqual(Number(component.grossSalary) - expectedTaxAmount);
    expect(component.showResult).toBeTruthy();
  });
});
