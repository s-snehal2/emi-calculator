import { getMonths } from "./emi";

export function validate(
  amount: string,
  rate: string,
  tenure: string,
  unit: string,
) {
  let amountError = "";
  let rateError = "";
  let tenureError = "";

  if (amount.trim() === "") {
    amountError = "Loan amount is required";
  } else if (Number(amount) < 1000 || Number(amount) > 100000000) {
    amountError = "Loan amount must be between 1,000 and 10,00,00,000";
  }

  if (rate.trim() === "") {
    rateError = "Interest rate is required";
  } else if (Number(rate) < 0 || Number(rate) > 50) {
    rateError = "Interest rate must be between 0 and 50";
  }

  const months = getMonths(tenure, unit);
  if (tenure.trim() === "") {
    tenureError = "Tenure is required";
  } else if (!Number.isInteger(months)) {
    tenureError = "Tenure must be a whole number of months";
  } else if (months < 1 || months > 480) {
    tenureError = "Tenure must be between 1 month and 40 years";
  }

  return { amountError, rateError, tenureError };
}
