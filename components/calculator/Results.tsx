import RadialChart from "./RadialChart";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { formatMoney } from "@/lib/format";

type Props = {
  isValid: boolean;
  amount: number;
  months: number;
  emi: number;
};

function Row(props: {
  label: string;
  value: string;
  dotColor?: string;
  id?: string;
}) {
  return (
    <div className="flex items-center justify-between py-3 text-sm">
      <span className="text-muted-foreground flex items-center gap-2">
        {props.dotColor && (
          <span
            className="size-2.5 rounded-full"
            style={{ background: props.dotColor }}
          ></span>
        )}
        {props.label}
      </span>
      <span id={props.id} className="font-semibold">
        {props.value}
      </span>
    </div>
  );
}

function Tile(props: { title: string; value: string }) {
  return (
    <div className="bg-muted rounded-lg p-3 text-center sm:p-4">
      <p className="text-muted-foreground text-xs">{props.title}</p>
      <p className="mt-1 text-lg font-semibold">{props.value}</p>
    </div>
  );
}

export default function Results({ isValid, amount, months, emi }: Props) {
  if (!isValid) {
    return (
      <Card className="h-full justify-center border-dashed">
        <CardContent className="text-muted-foreground text-center">
          Enter valid loan details to see your EMI.
        </CardContent>
      </Card>
    );
  }

  const totalPayment = emi * months;
  const totalInterest = totalPayment - amount;
  const interestPercent = (totalInterest / totalPayment) * 100;

  return (
    <Card className="h-full">
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle>Your EMI</CardTitle>
          <Badge variant="secondary">
            {months} {months === 1 ? "month" : "months"}
          </Badge>
        </div>
        <CardDescription>Equated monthly instalment</CardDescription>
      </CardHeader>

      <CardContent className="flex flex-1 flex-col gap-6">
        {/* the main answer */}
        <div className="bg-primary text-primary-foreground rounded-xl p-6">
          <p className="text-sm opacity-80">Monthly EMI</p>
          <p
            id="emi"
            className="mt-1 text-3xl font-bold tracking-tight sm:text-5xl"
          >
            {formatMoney(emi)}
          </p>
        </div>

        {/* chart + breakdown */}
        <div className="flex flex-1 flex-col items-center justify-center gap-6 sm:flex-row sm:justify-around">
          <RadialChart principal={amount} interest={totalInterest} />

          <div className="w-full max-w-xs">
            <Row
              dotColor="var(--chart-1)"
              label="Principal"
              value={formatMoney(amount)}
            />
            <Separator />
            <Row
              dotColor="var(--chart-2)"
              label="Total interest"
              value={formatMoney(totalInterest)}
              id="interest"
            />
            <Separator />
            <Row label="Total payment" value={formatMoney(totalPayment)} />
          </div>
        </div>

        {/* three small summary boxes */}
        <div className="grid grid-cols-3 gap-3">
          <Tile title="Instalments" value={String(months)} />
          <Tile
            title="Principal share"
            value={Math.round(100 - interestPercent) + "%"}
          />
          <Tile
            title="Interest share"
            value={Math.round(interestPercent) + "%"}
          />
        </div>
      </CardContent>
    </Card>
  );
}
