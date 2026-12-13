// lib/buildChecklist.ts :
import {
  CLOUD_INIT_FIELDS,
  SSH_COMMAND_TEMPLATE,
  PHASES,
  STEPS,
  WARNINGS,
} from "@/data/steps";
import { TROUBLESHOOTING } from "@/data/troubleshooting";
import { fillTemplate } from "@/lib/format";
import { tokensFor } from "@/lib/template";
import type {
  Allocation,
  ChecklistPhase,
  ChecklistStep,
  CloudInitRow,
  TroubleRow,
} from "@/types";

export function buildChecklist(a: Allocation): readonly ChecklistStep[] {
  const t = tokensFor(a);
  return STEPS.map((step) => ({
    id: step.id,
    phase: step.phase,
    title: fillTemplate(step.title, t),
    body: fillTemplate(a.turn === 1 && step.bodyFirstTurn ? step.bodyFirstTurn : step.body, t),
    params: (step.params ?? []).map((p) => ({
      label: p.label,
      value: fillTemplate(p.value, t),
      copy: p.copy,
    })),
    command: step.command,
  }));
}

export function buildWarnings(a: Allocation): readonly string[] {
  const t = tokensFor(a);
  return WARNINGS.map((w) => fillTemplate(w, t));
}

export function buildTroubleshooting(a: Allocation): readonly TroubleRow[] {
  const t = tokensFor(a);
  return TROUBLESHOOTING.map((row) => ({
    symptom: fillTemplate(row.symptom, t),
    action: fillTemplate(row.action, t),
  }));
}

export function buildCloudInit(a: Allocation): readonly CloudInitRow[] {
  const t = tokensFor(a);
  return CLOUD_INIT_FIELDS.map((row) => ({
    field: row.field,
    value: fillTemplate(row.value, t),
  }));
}

export function buildSshCommand(a: Allocation): string {
  return fillTemplate(SSH_COMMAND_TEMPLATE, tokensFor(a));
}

/** Mengelompokkan langkah ke fase kerja (urutan data dipertahankan). Fase kosong dibuang. */
export function buildChecklistPhases(a: Allocation): readonly ChecklistPhase[] {
  const steps = buildChecklist(a);
  return PHASES.map((phase) => ({
    ...phase,
    steps: steps.filter((s) => s.phase === phase.id),
  })).filter((phase) => phase.steps.length > 0);
}
