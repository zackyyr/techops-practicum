// components/NodeGroupTables.tsx :
import Link from "next/link";
import { ChevronRightIcon } from "lucide-react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { groupAllocationsByNode } from "@/lib/buildAllocation";

/** Satu tabel per node. Seluruh baris bisa diklik (stretched link), tanpa dropdown. */
export function NodeGroupTables() {
  return (
    <div className="space-y-5">
      {groupAllocationsByNode().map(({ node, rows }) => (
        <section key={node.name} aria-labelledby={`node-${node.name}`} className="overflow-hidden rounded-xl border bg-card">
          <header className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1 border-b bg-secondary/60 px-3 py-3 sm:px-4">
            <div className="flex items-center gap-2.5">
              <span aria-hidden="true" className="size-2 rounded-full bg-brand-green" />
              <h3 id={`node-${node.name}`} className="font-mono text-sm font-semibold">
                {node.name}
              </h3>
              <span className="text-sm text-muted-foreground">
                K{String(node.firstGroup).padStart(2, "0")} sampai K{String(node.lastGroup).padStart(2, "0")}
              </span>
            </div>
            <p className="font-mono text-xs text-muted-foreground">
              template {node.templateVmid} · {node.templateName}
            </p>
          </header>
          <Table>
            <TableHeader>
              <TableRow className="hover:bg-transparent">
                <TableHead className="h-9 px-3 text-xs sm:px-4">Kelompok</TableHead>
                <TableHead className="h-9 px-2 text-xs">Giliran</TableHead>
                <TableHead className="h-9 px-2 text-xs">VMID 21xx</TableHead>
                <TableHead className="h-9 px-2 text-xs">VMID 31xx</TableHead>
                <TableHead className="h-9 px-2 text-xs">IP VM utama</TableHead>
                <TableHead className="h-9 w-8 px-2 sm:w-10">
                  <span className="sr-only">Buka</span>
                </TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {rows.map((a) => (
                <TableRow
                  key={a.id}
                  className="group relative cursor-pointer transition-colors duration-150 hover:bg-brand-yellow/20 has-[:focus-visible]:bg-brand-yellow/20"
                >
                  <TableCell className="px-3 py-3 sm:px-4">
                    <Link
                      href={`/kelompok/${a.id}`}
                      className="text-sm font-semibold outline-none after:absolute after:inset-0 after:content-['']"
                    >
                      {a.id}
                      <span className="sr-only">, buka alokasi dan checklist</span>
                    </Link>
                  </TableCell>
                  <TableCell className="px-2 text-sm">{a.turn}</TableCell>
                  <TableCell className="px-2 font-mono text-xs sm:text-sm">{a.fullClone.vmid}</TableCell>
                  <TableCell className="px-2 font-mono text-xs sm:text-sm">{a.linkedClone.vmid}</TableCell>
                  <TableCell className="px-2 font-mono text-xs sm:text-sm">{a.mainVm.ip}</TableCell>
                  <TableCell className="px-2 text-muted-foreground">
                    <ChevronRightIcon className="size-4 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:text-foreground" />
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </section>
      ))}
    </div>
  );
}
