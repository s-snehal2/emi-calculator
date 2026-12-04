# Loan EMI Calculator

A small loan EMI calculator built with Next.js, React, TypeScript, Tailwind CSS and shadcn/ui. Amounts are in rupees (₹).

**Live demo / repo:** <your CodeSandbox or GitHub link>

## Features

- Inputs for loan amount, annual interest rate and tenure (years or months), each with a typed box and a slider
- Input validation with inline error messages
- Monthly EMI, total interest and total payment
- Radial chart of principal versus interest (hover a slice to see its amount)
- Yearly and monthly repayment schedule

## Getting started

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
```

## How the EMI is calculated

```
EMI = P × r × (1 + r)^n / ((1 + r)^n − 1)
```

- `P` = loan amount
- `r` = monthly interest rate (annual rate ÷ 12 ÷ 100)
- `n` = number of months

At 0% interest, the EMI is `P ÷ n`.

## Validation rules

| Field         | Allowed                             |
| ------------- | ----------------------------------- |
| Loan amount   | ₹1,000 to ₹10,00,00,000             |
| Interest rate | 0% to 50%                           |
| Tenure        | 1 to 480 months (whole months only) |

If any field is invalid, an error message appears and the results are hidden.

## Project structure

```
app/                     page, layout, global styles and theme
components/
  ui/                    official shadcn/ui components
  calculator/            app components
    EmiCalculator.tsx    holds the state, calculates, passes data down
    LoanForm.tsx         the "Loan details" card
    LoanField.tsx        label + input + slider + error
    Results.tsx          EMI, breakdown and summary
    RadialChart.tsx      principal vs interest chart
    ScheduleTable.tsx    yearly / monthly table
lib/                     plain TypeScript, no React
  emi.ts                 EMI formula
  validation.ts          input checks
  schedule.ts            repayment tables
  format.ts              ₹ formatting
```

## Tech stack

Next.js (App Router) · React · TypeScript · Tailwind CSS · shadcn/ui · Recharts

## Notes

- Only `EmiCalculator` holds state. The other components only receive props.
- Verified manually against known values, e.g. ₹1,00,000 at 12% for 12 months gives an EMI of ₹8,884.88. There are no automated tests yet.
