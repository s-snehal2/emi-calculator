"use client";

import { Calculator } from "lucide-react";
import { useState } from "react";
import LoanForm from "./LoanForm";
import Results from "./Results";
import ScheduleTable from "./ScheduleTable";
import { calculateEmi, getMonths } from "@/lib/emi";
import { makeMonthlySchedule, makeYearlySchedule } from "@/lib/schedule";
import { ScheduleRow } from "@/lib/types";
import { validate } from "@/lib/validation";

export default function EmiCalculator() {
  const [amount, setAmount] = useState("2500000");
  const [rate, setRate] = useState("8.5");
  const [tenure, setTenure] = useState("10");
  const [unit, setUnit] = useState("years");

  function changeUnit(newUnit: string) {
    if (unit === "years" && newUnit === "months") {
      setTenure(String(Number(tenure) * 12));
    }
    if (unit === "months" && newUnit === "years" && Number(tenure) % 12 === 0) {
      setTenure(String(Number(tenure) / 12));
    }
    setUnit(newUnit);
  }

  const errors = validate(amount, rate, tenure, unit);
  const isValid =
    errors.amountError === "" &&
    errors.rateError === "" &&
    errors.tenureError === "";

  const months = getMonths(tenure, unit);
  let emi = 0;
  let monthly: ScheduleRow[] = [];
  let yearly: ScheduleRow[] = [];
  if (isValid) {
    emi = calculateEmi(Number(amount), Number(rate), months);
    monthly = makeMonthlySchedule(Number(amount), Number(rate), months);
    yearly = makeYearlySchedule(monthly);
  }

  return (
    <main className="mx-auto max-w-7xl px-4 py-10">
      {/* page heading */}
      <div className="mb-8 flex items-center gap-4">
        <div className="bg-primary text-primary-foreground flex size-12 items-center justify-center rounded-xl">
          <Calculator className="size-6" />
        </div>
        <div>
          <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">
            Loan EMI Calculator
          </h1>
          <p className="text-muted-foreground">
            Plan your monthly payments before you borrow.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-5">
        <div className="lg:col-span-2">
          <LoanForm
            amount={amount}
            rate={rate}
            tenure={tenure}
            unit={unit}
            amountError={errors.amountError}
            rateError={errors.rateError}
            tenureError={errors.tenureError}
            onAmountChange={setAmount}
            onRateChange={setRate}
            onTenureChange={setTenure}
            onUnitChange={changeUnit}
          />
        </div>
        <div className="lg:col-span-3">
          <Results
            isValid={isValid}
            amount={Number(amount)}
            months={months}
            emi={emi}
          />
        </div>
      </div>

      {isValid && (
        <div className="mt-6">
          <ScheduleTable yearly={yearly} monthly={monthly} />
        </div>
      )}
    </main>
  );
}
