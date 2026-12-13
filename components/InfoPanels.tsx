// components/InfoPanels.tsx :
import { CollapsibleSection } from "@/components/CollapsibleSection";
import { CopyButton } from "@/components/CopyButton";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { LAB_NETWORK } from "@/data/groups";
import type { CloudInitRow } from "@/types";

function Panel({ id, title, children }: { id: string; title: string; children: React.ReactNode }) {
  return (
    <CollapsibleSection id={id} title={title}>
      {children}
    </CollapsibleSection>
  );
}

export function CloudInitTable({ rows, vmid }: { rows: readonly CloudInitRow[]; vmid: number }) {
  return (
    <Panel id="cloudinit-title" title={`Tab Cloud-Init VM ${vmid}`}>
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead className="w-2/5">Kolom</TableHead>
            <TableHead>Isi</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {rows.map((r) => (
            <TableRow key={r.field}>
              <TableCell className="align-top font-medium whitespace-normal">{r.field}</TableCell>
              <TableCell className="align-top whitespace-normal text-muted-foreground">{r.value}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
      <p className="mt-3 text-sm text-muted-foreground">
        Setelah terisi, klik Regenerate Image, baru Start.
      </p>
    </Panel>
  );
}

export function LabNetworkPanel() {
  const rows: ReadonlyArray<readonly [string, string, boolean]> = [
    ["URL Proxmox", LAB_NETWORK.proxmoxUrl, true],
    ["Bridge", LAB_NETWORK.bridge, true],
    ["Subnet", LAB_NETWORK.subnet, true],
    ["Gateway", LAB_NETWORK.gateway, true],
    ["DNS", LAB_NETWORK.dns, true],
    ["IP instance uji 31xx", "DHCP (jangan isi IP statis)", false],
  ];
  return (
    <Panel id="net-title" title="Jaringan lab">
      <dl className="divide-y">
        {rows.map(([label, value, copy]) => (
          <div key={label} className="flex items-center justify-between gap-3 py-2.5">
            <dt className="text-sm text-muted-foreground">{label}</dt>
            <dd className="flex min-w-0 items-center gap-1">
              <span className={`truncate text-sm ${copy ? "font-mono" : "font-medium"}`}>{value}</span>
              {copy ? <CopyButton value={value} label={label} /> : <span className="size-8 shrink-0" />}
            </dd>
          </div>
        ))}
      </dl>
    </Panel>
  );
}

export function WarningsPanel({ items }: { items: readonly string[] }) {
  return (
    <Panel id="warn-title" title="Catatan penting">
      <ul className="space-y-2.5">
        {items.map((w) => (
          <li key={w} className="flex gap-2.5 text-sm leading-relaxed">
            <span aria-hidden="true" className="mt-2 size-1 shrink-0 rounded-full bg-foreground" />
            <span>{w}</span>
          </li>
        ))}
      </ul>
    </Panel>
  );
}
