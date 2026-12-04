"use client";

import LoanField from "./LoanField";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

type Props = {
  amount: string;
  rate: string;
  tenure: string;
  unit: string;
  amountError: string;
  rateError: string;
  tenureError: string;
  onAmountChange: (value: string) => void;
  onRateChange: (value: string) => void;
  onTenureChange: (value: string) => void;
  onUnitChange: (value: string) => void;
};

export default function LoanForm(props: Props) {
  // The tenure slider goes up to 30 years or 360 months.
  let tenureMax = 30;
  let tenureMaxLabel = "30 yrs";
  if (props.unit === "months") {
    tenureMax = 360;
    tenureMaxLabel = "360 mo";
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Loan details</CardTitle>
        <CardDescription>Type a value or drag the slider.</CardDescription>
      </CardHeader>

      <CardContent className="space-y-2">
        <LoanField
          id="amount"
          label="Loan amount"
          prefix="₹"
          value={props.amount}
          onChange={props.onAmountChange}
          error={props.amountError}
          min={100000}
          max={50000000}
          step={50000}
          minLabel="₹1L"
          maxLabel="₹5Cr"
        />

        <LoanField
          id="rate"
          label="Annual interest rate"
          suffix="%"
          value={props.rate}
          onChange={props.onRateChange}
          error={props.rateError}
          min={1}
          max={30}
          step={0.1}
          minLabel="1%"
          maxLabel="30%"
        />

        <LoanField
          id="tenure"
          label="Loan tenure"
          value={props.tenure}
          onChange={props.onTenureChange}
          error={props.tenureError}
          min={1}
          max={tenureMax}
          step={1}
          minLabel="1"
          maxLabel={tenureMaxLabel}
        >
          <Select value={props.unit} onValueChange={props.onUnitChange}>
            <SelectTrigger aria-label="Tenure unit" className="w-28">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="years">Years</SelectItem>
              <SelectItem value="months">Months</SelectItem>
            </SelectContent>
          </Select>
        </LoanField>
      </CardContent>
    </Card>
  );
}
