import { Component } from '@angular/core';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent
{
  basic!: number;
  hra!: number;
  allowance!: number;
  daysWorked!: number;
  showResult: boolean = false;

  // Tax slabs configuration for easy maintenance
  private readonly taxSlabs = [
    { threshold: 0, rate: 0, max: 300000 },
    { threshold: 300000, rate: 0.1, max: 500000 },
    { threshold: 500000, rate: 0.2, max: 1000000 },
    { threshold: 1000000, rate: 0.3, max: Infinity }
  ];

  grossSalary = 0;
  taxAmount = 0;
  netSalary = 0;
  isCalculating = false;

  get isFormValid(): boolean {
    return !!(this.basic && this.hra && this.allowance && this.daysWorked);
  }

  public async calculateSalary(): Promise<void> {
    if (!this.isFormValid) return;
    
    this.isCalculating = true;
    
    // Simulate loading for better UX
    await new Promise(resolve => setTimeout(resolve, 500));
    
    try {
      // Calculate gross salary
      const grossSalaryYearly = this.calculateGrossSalary();
      
      // Calculate tax using optimized slab system
      const taxAmount = this.calculateTax(grossSalaryYearly);
      
      // Calculate net salary
      const netSalary = grossSalaryYearly - taxAmount;
      
      // Update display values
      this.grossSalary = Math.round(grossSalaryYearly * 100) / 100;
      this.taxAmount = Math.round(taxAmount * 100) / 100;
      this.netSalary = Math.round(netSalary * 100) / 100;
      
      this.showResult = true;
    } finally {
      this.isCalculating = false;
    }
  }

  private calculateGrossSalary(): number {
    const grossSalaryMonthly = (this.basic + this.hra + this.allowance) * this.daysWorked;
    return grossSalaryMonthly * 12;
  }

  private calculateTax(grossSalary: number): number {
    let tax = 0;
    let remainingAmount = grossSalary;

    for (const slab of this.taxSlabs) {
      if (remainingAmount <= 0) break;
      
      const taxableInThisSlab = Math.min(
        remainingAmount, 
        slab.max - slab.threshold
      );
      
      if (taxableInThisSlab > 0) {
        tax += taxableInThisSlab * slab.rate;
        remainingAmount -= taxableInThisSlab;
      }
    }

    return tax;
  }

  public reset(): void {
    this.basic = 0;
    this.hra = 0;
    this.allowance = 0;
    this.daysWorked = 0;
    this.showResult = false;
    this.grossSalary = 0;
    this.taxAmount = 0;
    this.netSalary = 0;
  }

}
