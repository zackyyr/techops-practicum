// components/SkeletonBlocks.tsx :
import { Skeleton } from "@/components/ui/skeleton";
import { cn } from "@/lib/utils";

/** Kotak shimmer. Tinggi dan lebar dipasang lewat className agar bentuknya sama dengan aslinya. */
export function Bar({ className }: { className?: string }) {
  return <Skeleton className={cn("shimmer animate-none rounded-md", className)} />;
}

function CardShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="rounded-xl border bg-card p-4 sm:p-5" aria-hidden="true">
      {children}
    </div>
  );
}

export function SkeletonAllocationCard() {
  return (
    <CardShell>
      <Bar className="mb-5 h-5 w-32" />
      <div className="space-y-4">
        {Array.from({ length: 8 }, (_, i) => (
          <div key={i} className="flex items-center justify-between gap-3">
            <Bar className="h-4 w-24" />
            <Bar className="h-8 w-40" />
          </div>
        ))}
      </div>
    </CardShell>
  );
}

export function SkeletonChecklist() {
  return (
    <CardShell>
      <Bar className="mb-5 h-5 w-40" />
      <div className="space-y-5">
        {Array.from({ length: 6 }, (_, i) => (
          <div key={i} className="flex gap-3">
            <Bar className="size-4 shrink-0" />
            <div className="w-full space-y-2">
              <Bar className="h-4 w-1/2" />
              <Bar className="h-3 w-full" />
            </div>
          </div>
        ))}
      </div>
    </CardShell>
  );
}

/** Meniru tiga tabel node (4 baris per node). */
export function SkeletonTable({ nodes = 3, rows = 4 }: { nodes?: number; rows?: number }) {
  return (
    <div className="space-y-5" aria-hidden="true">
      {Array.from({ length: nodes }, (_, n) => (
        <div key={n} className="overflow-hidden rounded-xl border">
          <div className="border-b bg-secondary/60 px-4 py-3">
            <Bar className="h-4 w-48" />
          </div>
          {Array.from({ length: rows }, (_, i) => (
            <div key={i} className="border-b p-3 last:border-b-0">
              <Bar className="h-5 w-full" />
            </div>
          ))}
        </div>
      ))}
    </div>
  );
}

export function SkeletonSummary() {
  return (
    <div className="grid grid-cols-2 gap-2.5 lg:grid-cols-4 lg:gap-4" aria-hidden="true">
      {Array.from({ length: 4 }, (_, i) => (
        <div key={i} className="rounded-xl border p-4">
          <Bar className="h-3 w-16" />
          <Bar className="mt-3 h-7 w-24" />
          <Bar className="mt-2 h-3 w-28" />
        </div>
      ))}
    </div>
  );
}

export function SkeletonPageHeading() {
  return (
    <div className="space-y-3" aria-hidden="true">
      <Bar className="h-8 w-56" />
      <Bar className="h-4 w-80 max-w-full" />
    </div>
  );
}
