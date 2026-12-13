// components/GroupSummary.tsx :
import type { Allocation } from "@/types";

/** Ringkasan sekilas: empat nilai yang paling sering ditanyakan. */
export function GroupSummary({ allocation: a }: { allocation: Allocation }) {
  const tiles: ReadonlyArray<readonly [string, string, string]> = [
    ["Node", a.node, `giliran ${a.turn} dari ${a.turnOrder.length}`],
    ["Full clone", String(a.fullClone.vmid), a.fullClone.name],
    ["Linked clone", String(a.linkedClone.vmid), a.linkedClone.name],
    ["User Cloud-Init", a.cloudInitUser, "IP Config DHCP"],
  ];
  return (
    <dl className="grid grid-cols-2 gap-2.5 lg:grid-cols-4 lg:gap-4">
      {tiles.map(([label, value, hint]) => (
        <div key={label} className="rounded-xl border bg-card p-3.5 sm:p-4">
          <dt className="text-xs font-medium text-muted-foreground">{label}</dt>
          <dd className="mt-1.5 truncate font-mono text-xl font-semibold tracking-tight sm:text-2xl">{value}</dd>
          <dd className="mt-0.5 truncate font-mono text-xs text-muted-foreground">{hint}</dd>
        </div>
      ))}
    </dl>
  );
}
