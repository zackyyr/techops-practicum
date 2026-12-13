// components/TroubleTable.tsx :
import { CollapsibleSection } from "@/components/CollapsibleSection";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import type { TroubleRow } from "@/types";

export function TroubleTable({ rows }: { rows: readonly TroubleRow[] }) {
  return (
    <CollapsibleSection id="trouble-title" title="Kendala umum">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead className="w-2/5">Gejala</TableHead>
            <TableHead>Tindakan</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {rows.map((r) => (
            <TableRow key={r.symptom}>
              <TableCell className="align-top font-medium whitespace-normal">{r.symptom}</TableCell>
              <TableCell className="align-top whitespace-normal text-muted-foreground">{r.action}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </CollapsibleSection>
  );
}
