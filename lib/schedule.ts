import { calculateEmi } from "./emi";
import { ScheduleRow } from "./types";

// Each month: interest = balance * monthly rate, the rest of the EMI pays the loan.
export function makeMonthlySchedule(
  amount: number,
  yearlyRate: number,
  months: number,
): ScheduleRow[] {
  const r = yearlyRate / 12 / 100;
  const emi = calculateEmi(amount, yearlyRate, months);
  const rows: ScheduleRow[] = [];
  let balance = amount;

  for (let month = 1; month <= months; month++) {
    const interest = balance * r;
    const principal = emi - interest;
    balance = balance - principal;
    if (month === months) {
      balance = 0; // removes tiny rounding leftovers
    }
    rows.push({
      number: month,
      principal: principal,
      interest: interest,
      balance: balance,
    });
  }

  return rows;
}

// Adds the months together, 12 at a time, to get one row per year.
export function makeYearlySchedule(monthlyRows: ScheduleRow[]): ScheduleRow[] {
  const rows: ScheduleRow[] = [];

  for (const month of monthlyRows) {
    const year = Math.ceil(month.number / 12);

    // first month of a new year: start a new row
    if (rows.length < year) {
      rows.push({ number: year, principal: 0, interest: 0, balance: 0 });
    }

    const row = rows[year - 1];
    row.principal = row.principal + month.principal;
    row.interest = row.interest + month.interest;
    row.balance = month.balance; // balance at the end of the year
  }

  return rows;
}
