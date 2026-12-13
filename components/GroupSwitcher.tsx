// components/GroupSwitcher.tsx :
import Link from "next/link";
import { groupAllocationsByNode } from "@/lib/buildAllocation";
import type { GroupId } from "@/types";

/** Pindah kelompok tanpa dropdown: semua 12 kelompok sebagai tautan, dikelompokkan per node. */
export function GroupSwitcher({ current }: { current: GroupId }) {
  return (
    <nav aria-label="Pindah kelompok" className="flex flex-col gap-2.5 sm:flex-row sm:flex-wrap sm:gap-x-8 sm:gap-y-3">
      {groupAllocationsByNode().map(({ node, rows }) => (
        <div key={node.name} className="flex items-center gap-3">
          <span className="w-10 font-mono text-xs text-muted-foreground">{node.name}</span>
          <ul className="flex gap-1.5">
            {rows.map((a) => {
              const active = a.id === current;
              return (
                <li key={a.id}>
                  <Link
                    href={`/kelompok/${a.id}`}
                    aria-current={active ? "page" : undefined}
                    className={`inline-flex h-8 min-w-11 items-center justify-center rounded-md border px-2 text-xs font-semibold transition-colors duration-150 focus-visible:ring-[3px] focus-visible:ring-ring/50 focus-visible:outline-none ${
                      active
                        ? "border-brand-yellow bg-brand-yellow text-black"
                        : "bg-background hover:border-foreground/30 hover:bg-secondary"
                    }`}
                  >
                    {a.id}
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      ))}
    </nav>
  );
}
