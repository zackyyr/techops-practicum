// app/page.tsx :
import { TutorialButton } from "@/components/TutorialDialog";
import { NodeGroupTables } from "@/components/NodeGroupTables";
import { SessionPanel } from "@/components/SessionPanel";
import { GROUP_COUNT, NODES } from "@/data/groups";
import { formatNumber } from "@/lib/format";

export default function HomePage() {
  const turns = NODES[0].mainIpOctets.length;
  const stats: ReadonlyArray<readonly [number, string]> = [
    [GROUP_COUNT, "kelompok"],
    [NODES.length, "node"],
    [turns, "giliran per node"],
  ];

  return (
    <div className="space-y-10 sm:space-y-12">
      <section className="rounded-2xl border bg-card p-5 sm:p-8">
        <div>
          <div className="min-w-0 space-y-4">
            <div className="space-y-2">
              <p className="text-xs font-medium tracking-wide text-muted-foreground sm:text-sm">
                Praktikum 5 · MPK1300248
              </p>
              <h1 className="text-3xl font-semibold tracking-tight text-balance sm:text-4xl">
                Template, Clone, dan Cloud-Init
              </h1>
              <p className="max-w-2xl text-sm leading-relaxed text-muted-foreground sm:text-base">
                Klik kelompokmu di tabel untuk melihat node, giliran, VMID, nama VM, dan checklist langkah kerja dengan nilai yang sudah terisi.
              </p>
            </div>
            <ul className="flex flex-wrap gap-x-6 gap-y-1 text-sm">
              {stats.map(([n, label]) => (
                <li key={label}>
                  <span className="font-mono text-base font-semibold">{formatNumber(n)}</span>{" "}
                  <span className="text-muted-foreground">{label}</span>
                </li>
              ))}
            </ul>
            <TutorialButton variant="default" />
          </div>
        </div>
      </section>

      <section id="kelompok" aria-labelledby="kelompok-title" className="scroll-mt-20 space-y-4">
        <div>
          <h2 id="kelompok-title" className="text-xl font-semibold tracking-tight">
            Pilih kelompok
          </h2>
          <p className="mt-1 text-sm text-muted-foreground">
            Dikelompokkan per node. Klik baris mana saja untuk membuka.
          </p>
        </div>
        <NodeGroupTables />
      </section>

      <SessionPanel />
    </div>
  );
}
