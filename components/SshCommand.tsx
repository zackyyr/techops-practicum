// components/SshCommand.tsx :
import { CollapsibleSection } from "@/components/CollapsibleSection";
import { CopyButton } from "@/components/CopyButton";

export function SshCommand({ command }: { command: string }) {
  return (
    <CollapsibleSection id="ssh-title" title="Perintah SSH">
      <p className="text-sm text-muted-foreground">Ganti IP_DHCP dengan IP yang terbaca di Console.</p>
      <div className="mt-3 flex items-start justify-between gap-2 rounded-md border bg-secondary px-3 py-2">
        <code className="min-w-0 break-all font-mono text-xs leading-relaxed">{command}</code>
        <CopyButton value={command} label="perintah SSH" />
      </div>
    </CollapsibleSection>
  );
}
