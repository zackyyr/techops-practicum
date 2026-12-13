// components/Checklist.tsx :
"use client";

import { useMemo, useState } from "react";
import { Checkbox } from "@/components/ui/checkbox";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { CollapsibleSection } from "@/components/CollapsibleSection";
import { CopyButton } from "@/components/CopyButton";
import { SkeletonChecklist } from "@/components/SkeletonBlocks";
import { useProgress } from "@/hooks/useProgress";
import { formatNumber } from "@/lib/format";
import type { ChecklistPhase, GroupId } from "@/types";

export function Checklist({
  groupId,
  phases,
}: {
  groupId: GroupId;
  phases: readonly ChecklistPhase[];
}) {
  const steps = useMemo(() => phases.flatMap((p) => p.steps), [phases]);
  const stepIds = useMemo(() => steps.map((s) => s.id), [steps]);
  const { hydrated, done, setStep, reset } = useProgress(groupId, stepIds);
  const [confirmOpen, setConfirmOpen] = useState(false);

  if (!hydrated) return <SkeletonChecklist />;

  const total = steps.length;
  const count = steps.filter((s) => done.has(s.id)).length;

  return (
    <CollapsibleSection
      id="checklist-title"
      title="Checklist langkah kerja"
      meta={
        <span aria-live="polite">
          {formatNumber(count)} dari {formatNumber(total)} langkah selesai
        </span>
      }
    >
      <div className="flex items-center justify-between gap-3">
        <div
          className="h-1.5 flex-1 overflow-hidden rounded-full bg-secondary"
          role="progressbar"
          aria-label="Progres checklist"
          aria-valuemin={0}
          aria-valuemax={total}
          aria-valuenow={count}
        >
          <div
            className="h-full rounded-full bg-brand-green transition-[width] duration-200"
            style={{ width: `${(count / total) * 100}%` }}
          />
        </div>
        <Button
          type="button"
          variant="outline"
          size="sm"
          disabled={count === 0}
          onClick={() => setConfirmOpen(true)}
          className="shrink-0 transition-colors duration-150"
        >
          Reset
        </Button>
      </div>

      <div className="mt-5 space-y-6">
        {phases.map((phase) => {
          const phaseDone = phase.steps.filter((st) => done.has(st.id)).length;
          return (
            <section key={phase.id} aria-labelledby={`phase-${phase.id}`}>
              <header className="flex items-center justify-between gap-3 rounded-lg bg-secondary px-3 py-2">
                <div className="min-w-0">
                  <h3 id={`phase-${phase.id}`} className="text-sm font-semibold">
                    {phase.label}
                  </h3>
                  <p className="truncate text-xs text-muted-foreground">{phase.hint}</p>
                </div>
                <span
                  className={`shrink-0 rounded-full px-2 py-0.5 font-mono text-xs font-medium ${
                    phaseDone === phase.steps.length ? "bg-brand-green text-white" : "bg-background text-foreground"
                  }`}
                >
                  {formatNumber(phaseDone)}/{formatNumber(phase.steps.length)}
                </span>
              </header>
              <ol className="divide-y">
                {phase.steps.map((step) => {
                  const checked = done.has(step.id);
                  const inputId = `step-${step.id}`;
                  const number = steps.indexOf(step) + 1;
                  return (
                    <li key={step.id} className="flex gap-3 py-4 last:pb-1">
                      <Checkbox
                        id={inputId}
                        checked={checked}
                        onCheckedChange={(value) => setStep(step.id, value === true)}
                        className="mt-0.5"
                      />
                      <div className="min-w-0 flex-1">
                        <label
                          htmlFor={inputId}
                          className={`block text-sm font-medium leading-snug ${checked ? "text-muted-foreground line-through" : ""}`}
                        >
                          {formatNumber(number)}. {step.title}
                        </label>
                        <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{step.body}</p>
                        {step.params.length > 0 && (
                          <dl className="mt-2 divide-y rounded-md border px-3">
                            {step.params.map((p) => (
                              <div key={p.label} className="flex items-center justify-between gap-3 py-1">
                                <dt className="text-xs text-muted-foreground">{p.label}</dt>
                                <dd className="flex min-w-0 items-center gap-1">
                                  <span className="truncate font-mono text-xs">{p.value}</span>
                                  {p.copy ? (
                                    <CopyButton value={p.value} label={p.label} />
                                  ) : (
                                    <span className="size-8 shrink-0" />
                                  )}
                                </dd>
                              </div>
                            ))}
                          </dl>
                        )}
                        {step.command && (
                          <div className="mt-2 flex items-center justify-between gap-2 rounded-md border bg-secondary px-3 py-1">
                            <code className="truncate font-mono text-xs">{step.command}</code>
                            <CopyButton value={step.command} label="perintah" />
                          </div>
                        )}
                      </div>
                    </li>
                  );
                })}
              </ol>
            </section>
          );
        })}
      </div>

      <Dialog open={confirmOpen} onOpenChange={setConfirmOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Reset progres {groupId}?</DialogTitle>
            <DialogDescription>
              Semua centang checklist kelompok {groupId} di perangkat ini akan dihapus. Tindakan ini tidak bisa dibatalkan.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <DialogClose asChild>
              <Button type="button" variant="outline">
                Batal
              </Button>
            </DialogClose>
            <Button
              type="button"
              onClick={() => {
                reset();
                setConfirmOpen(false);
              }}
            >
              Ya, reset
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </CollapsibleSection>
  );
}
