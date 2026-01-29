import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-calculator-page',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './calculator-page.html',
})
export class CalculatorPage {

  loanAmount: number = 100000;
  interestRate: number = 1;
  loanTenure: number = 1;

  emi: number = 0;
  totalInterest: number = 0;
  totalAmount: number = 0;

  calculateEMI() {
    const P = this.loanAmount;
    const r = this.interestRate / 12 / 100;
    const n = this.loanTenure * 12;

    if (P && r && n) {
      this.emi =
        (P * r * Math.pow(1 + r, n)) /
        (Math.pow(1 + r, n) - 1);

      this.totalAmount = this.emi * n;
      this.totalInterest = this.totalAmount - P;
    }
  }

  reset() {
    this.loanAmount = 100000;
    this.interestRate = 1;
    this.loanTenure = 1;
    this.emi = 0;
    this.totalInterest = 0;
    this.totalAmount = 0;
  }
}
