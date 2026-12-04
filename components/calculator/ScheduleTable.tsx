"use client";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { formatMoney } from "@/lib/format";
import { ScheduleRow } from "@/lib/types";

// One table. Used twice: once for years, once for months.
function ScheduleRows(props: { rows: ScheduleRow[]; firstColumn: string }) {
  return (
    <div className="max-h-96 overflow-auto rounded-lg border">
      <Table>
        <TableHeader className="bg-muted sticky top-0">
          <TableRow>
            <TableHead className="px-2 sm:px-4">{props.firstColumn}</TableHead>
            <TableHead className="px-2 sm:px-4 text-right">Principal</TableHead>
            <TableHead className="px-2 sm:px-4 text-right">Interest</TableHead>
            <TableHead className="px-2 sm:px-4 text-right">Balance</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {props.rows.map((row) => (
            <TableRow key={row.number}>
              <TableCell className="px-2 sm:px-4 font-medium">
                {row.number}
              </TableCell>
              <TableCell className="px-2 sm:px-4 text-right">
                {formatMoney(row.principal, 0)}
              </TableCell>
              <TableCell className="px-2 sm:px-4 text-right">
                {formatMoney(row.interest, 0)}
              </TableCell>
              <TableCell className="text-muted-foreground px-2 sm:px-4 text-right">
                {formatMoney(row.balance, 0)}
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}

type Props = {
  yearly: ScheduleRow[];
  monthly: ScheduleRow[];
};

export default function ScheduleTable({ yearly, monthly }: Props) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Repayment schedule</CardTitle>
        <CardDescription>
          How each payment is split between principal and interest.
        </CardDescription>
      </CardHeader>

      <CardContent>
        <Tabs defaultValue="yearly">
          <TabsList>
            <TabsTrigger value="yearly">Yearly</TabsTrigger>
            <TabsTrigger value="monthly">Monthly</TabsTrigger>
          </TabsList>

          <TabsContent value="yearly">
            <ScheduleRows rows={yearly} firstColumn="Year" />
          </TabsContent>
          <TabsContent value="monthly">
            <ScheduleRows rows={monthly} firstColumn="Month" />
          </TabsContent>
        </Tabs>
      </CardContent>
    </Card>
  );
}
