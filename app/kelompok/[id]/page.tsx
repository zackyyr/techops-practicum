// app/kelompok/[id]/page.tsx :
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { GroupSummary } from "@/components/GroupSummary";
import { GroupSwitcher } from "@/components/GroupSwitcher";
import { GroupView } from "@/components/GroupView";
import {
  buildChecklistPhases,
  buildCloudInit,
  buildSshCommand,
  buildTroubleshooting,
  buildWarnings,
} from "@/lib/buildChecklist";
import { buildAllocation } from "@/lib/buildAllocation";
import { GROUP_IDS, parseGroupId } from "@/lib/groups";

export const dynamicParams = false;

export function generateStaticParams() {
  return GROUP_IDS.map((id) => ({ id }));
}

export async function generateMetadata({ params }: PageProps<"/kelompok/[id]">): Promise<Metadata> {
  const id = parseGroupId((await params).id);
  return { title: id ?? "Tidak ditemukan" };
}

export default async function GroupPage({ params }: PageProps<"/kelompok/[id]">) {
  const id = parseGroupId((await params).id);
  if (!id) notFound();

  const allocation = buildAllocation(id);

  return (
    <div className="mx-auto max-w-4xl space-y-6 sm:space-y-8">
      <header className="space-y-4">
        <div>
          <p className="font-mono text-xs font-medium text-muted-foreground sm:text-sm">
            {allocation.node} · giliran {allocation.turn} dari {allocation.turnOrder.length}
          </p>
          <h1 className="mt-1 text-3xl font-semibold tracking-tight sm:text-4xl">Kelompok {id}</h1>
        </div>
        <GroupSwitcher current={id} />
      </header>

      <GroupSummary allocation={allocation} />

      <GroupView
        allocation={allocation}
        phases={buildChecklistPhases(allocation)}
        warnings={buildWarnings(allocation)}
        troubles={buildTroubleshooting(allocation)}
        cloudInit={buildCloudInit(allocation)}
        sshCommand={buildSshCommand(allocation)}
      />
    </div>
  );
}
