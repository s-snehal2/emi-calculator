"use client";
import { ReactNode } from "react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Slider } from "@/components/ui/slider";

type Props = {
  id: string;
  label: string;
  value: string;
  onChange: (newValue: string) => void;
  error: string;
  min: number;
  max: number;
  step: number;
  minLabel: string;
  maxLabel: string;
  prefix?: string;
  suffix?: string;
  children?: ReactNode;
};

export default function LoanField(props: Props) {
  const {
    id,
    label,
    value,
    onChange,
    error,
    min,
    max,
    step,
    minLabel,
    maxLabel,
    prefix,
    suffix,
    children,
  } = props;

  let sliderValue = Number(value);
  if (isNaN(sliderValue) || sliderValue < min) sliderValue = min;
  if (sliderValue > max) sliderValue = max;

  return (
    <div className="space-y-3">
      <Label htmlFor={id}>{label}</Label>

      <div className="flex gap-2">
        <div className="relative flex-1">
          {prefix && (
            <span className="text-muted-foreground absolute top-2 left-3">
              {prefix}
            </span>
          )}

          <Input
            id={id}
            type="number"
            value={value}
            onChange={(e) => onChange(e.target.value)}
            aria-invalid={error !== ""}
            className={
              "text-base font-semibold " +
              (prefix ? "pl-7 " : "") +
              (suffix ? "pr-8" : "")
            }
          />

          {suffix && (
            <span className="text-muted-foreground absolute top-2 right-3">
              {suffix}
            </span>
          )}
        </div>

        {children}
      </div>

      <Slider
        aria-label={label}
        min={min}
        max={max}
        step={step}
        value={[sliderValue]}
        onValueChange={(values) =>
          onChange(String(Math.round(values[0] * 100) / 100))
        }
      />

      <div className="text-muted-foreground flex justify-between text-xs">
        <span>{minLabel}</span>
        <span>{maxLabel}</span>
      </div>

      <p id={id + "-error"} className="text-destructive h-4 text-xs">
        {error}
      </p>
    </div>
  );
}
