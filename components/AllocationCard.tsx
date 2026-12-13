// components/AllocationCard.tsx :
import { CollapsibleSection } from "@/components/CollapsibleSection";
import { ValueRow } from "@/components/ValueRow";
import type { Allocation } from "@/types";

function Group({ title, hint, children }: { title: string; hint: string; children: React.ReactNode }) {
  return (
    <div className="py-4 first:pt-0 last:pb-0">
      <div className="flex items-baseline justify-between gap-3">
        <h3 className="text-sm font-semibold">{title}</h3>
        <p className="text-xs text-muted-foreground">{hint}</p>
      </div>
      <dl className="mt-1 divide-y">{children}</dl>
    </div>
  );
}

/** Nilai dikelompokkan menurut hubungannya: lokasi, full clone, linked clone, VM utama. */
export function AllocationCard({ allocation: a }: { allocation: Allocation }) {
  return (
    <CollapsibleSection id="alokasi-title" title={`Alokasi ${a.id}`}>
      <div className="divide-y">
        <Group title="Lokasi" hint="Di mana kamu bekerja">
          <ValueRow label="Node" value={a.node} />
          <ValueRow
            label="Giliran"
            value={`${a.turn} dari ${a.turnOrder.length} (${a.turnOrder.join(" → ")})`}
            mono={false}
            copy={false}
          />
          <ValueRow
            label="Template sumber"
            value={`${a.sourceTemplate.vmid} (${a.sourceTemplate.name})`}
            copyValue={String(a.sourceTemplate.vmid)}
          />
          <ValueRow label="Resource Pool" value={a.pool} />
        </Group>
        <Group title="Full clone" hint="Template latihan">
          <ValueRow label="VMID" value={String(a.fullClone.vmid)} />
          <ValueRow label="Nama" value={a.fullClone.name} />
        </Group>
        <Group title="Linked clone" hint="Instance uji">
          <ValueRow label="VMID" value={String(a.linkedClone.vmid)} />
          <ValueRow label="Nama dan hostname" value={a.linkedClone.name} />
          <ValueRow label="User Cloud-Init" value={a.cloudInitUser} />
          <ValueRow label="IP Config" value={a.ipConfig} copy={false} />
        </Group>
        <Group title="VM utama" hint="Dialokasikan pengampu">
          <ValueRow label="VMID" value={String(a.mainVm.vmid)} />
          <ValueRow label="IP" value={a.mainVm.ip} />
        </Group>
      </div>
    </CollapsibleSection>
  );
}
