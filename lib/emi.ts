export function getMonths(tenure: string, unit: string): number {
  if (unit === "years") {
    return Number(tenure) * 12;
  }
  return Number(tenure);
}

export function calculateEmi(
  amount: number,
  yearlyRate: number,
  months: number,
): number {
  const r = yearlyRate / 12 / 100;

  // With 0% interest the formula would divide by zero, so split evenly.
  if (r === 0) {
    return amount / months;
  }

  const growth = Math.pow(1 + r, months);
  return (amount * r * growth) / (growth - 1);
}
