// components/CollapsibleSection.tsx :
"use client";

import { ChevronDownIcon } from "lucide-react";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible";

/** Kartu yang bisa dilipat. Judul + ringkasan (meta) tetap terlihat saat terlipat. */
export function CollapsibleSection({
  id,
  title,
  meta,
  defaultOpen = true,
  children,
}: {
  id: string;
  title: string;
  /** Teks pendek di bawah judul, mis. progres. Tetap tampil saat terlipat. */
  meta?: React.ReactNode;
  defaultOpen?: boolean;
  children: React.ReactNode;
}) {
  return (
    <Collapsible defaultOpen={defaultOpen} className="group/section rounded-xl border bg-card">
      <h2 id={id} className="text-lg font-semibold tracking-tight">
        <CollapsibleTrigger className="flex w-full items-center justify-between gap-3 rounded-xl p-4 text-left transition-colors duration-150 hover:bg-secondary/60 focus-visible:ring-[3px] focus-visible:ring-ring/50 focus-visible:outline-none sm:p-5">
          <span className="min-w-0">
            <span className="block">{title}</span>
            {meta && <span className="mt-1 block text-sm font-normal tracking-normal text-muted-foreground">{meta}</span>}
          </span>
          <ChevronDownIcon
            aria-hidden="true"
            className="size-5 shrink-0 text-muted-foreground transition-transform duration-200 group-data-[state=open]/section:rotate-180"
          />
        </CollapsibleTrigger>
      </h2>
      <CollapsibleContent className="overflow-hidden data-[state=closed]:animate-collapsible-up data-[state=open]:animate-collapsible-down">
        <div className="px-4 pb-4 sm:px-5 sm:pb-5">{children}</div>
      </CollapsibleContent>
    </Collapsible>
  );
}
