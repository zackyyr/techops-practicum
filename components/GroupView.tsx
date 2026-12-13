// components/GroupView.tsx :
"use client";

import { ClipboardListIcon, CircleHelpIcon, ServerIcon } from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { AllocationCard } from "@/components/AllocationCard";
import { Checklist } from "@/components/Checklist";
import { CloudInitTable, LabNetworkPanel, WarningsPanel } from "@/components/InfoPanels";
import { SshCommand } from "@/components/SshCommand";
import { TroubleTable } from "@/components/TroubleTable";
import type {
  Allocation,
  ChecklistPhase,
  CloudInitRow,
  TroubleRow,
} from "@/types";

interface Props {
  allocation: Allocation;
  phases: readonly ChecklistPhase[];
  warnings: readonly string[];
  troubles: readonly TroubleRow[];
  cloudInit: readonly CloudInitRow[];
  sshCommand: string;
}

// Semua panel selalu dirender. Di mobile hanya satu yang tampil (tab bawah),
// di desktop semuanya tampil dalam satu kolom, berurutan dari atas ke bawah.
const PANEL = "outline-none data-[state=inactive]:hidden lg:data-[state=inactive]:block!";

export function GroupView({ allocation, phases, warnings, troubles, cloudInit, sshCommand }: Props) {
  const id = allocation.id;

  return (
    <Tabs defaultValue="alokasi" className="gap-0">
      <TabsList
        aria-label="Bagian halaman"
        className="fixed inset-x-0 bottom-0 z-40 h-16 w-full justify-around gap-0 rounded-none border-t bg-background p-0 lg:hidden"
      >
        <NavTrigger value="alokasi" label="Alokasi" icon={<ServerIcon />} />
        <NavTrigger value="checklist" label="Checklist" icon={<ClipboardListIcon />} />
        <NavTrigger value="kendala" label="Kendala" icon={<CircleHelpIcon />} />
      </TabsList>

      <div className="flex flex-col gap-4 lg:gap-6">
        <TabsContent value="alokasi" forceMount className={`${PANEL} space-y-4`}>
          <AllocationCard allocation={allocation} />
          <CloudInitTable rows={cloudInit} vmid={allocation.linkedClone.vmid} />
          <SshCommand command={sshCommand} />
          <LabNetworkPanel />
        </TabsContent>

        <TabsContent value="checklist" forceMount className={`${PANEL} space-y-4`}>
          <Checklist groupId={id} phases={phases} />
          <WarningsPanel items={warnings} />
        </TabsContent>

        <TabsContent value="kendala" forceMount className={PANEL}>
          <TroubleTable rows={troubles} />
        </TabsContent>
      </div>
    </Tabs>
  );
}

function NavTrigger({ value, label, icon }: { value: string; label: string; icon: React.ReactNode }) {
  return (
    <TabsTrigger
      value={value}
      className="h-full flex-col gap-1 rounded-none text-xs data-[state=active]:bg-transparent data-[state=active]:shadow-none data-[state=active]:after:opacity-100 after:inset-x-6 after:top-0 after:bottom-auto after:h-1 after:rounded-b-full after:bg-brand-yellow"
    >
      {icon}
      {label}
    </TabsTrigger>
  );
}
