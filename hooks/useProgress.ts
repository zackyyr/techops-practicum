// hooks/useProgress.ts :
"use client";

import { useCallback, useMemo } from "react";
import { useStorageValue } from "@/hooks/useStorageValue";
import {
  parseProgress,
  progressKey,
  removeRaw,
  serializeProgress,
  writeRaw,
} from "@/lib/storage";
import type { GroupId } from "@/types";

export function useProgress(groupId: GroupId, stepIds: readonly string[]) {
  const key = progressKey(groupId);
  const raw = useStorageValue(key);
  const hydrated = raw !== undefined;
  const done = useMemo(
    () => parseProgress(raw ?? null, stepIds),
    [raw, stepIds],
  );

  const setStep = useCallback(
    (stepId: string, checked: boolean) => {
      const next = new Set(done);
      if (checked) next.add(stepId);
      else next.delete(stepId);
      writeRaw(key, serializeProgress(next));
    },
    [done, key],
  );

  const reset = useCallback(() => removeRaw(key), [key]);

  return { hydrated, done, setStep, reset };
}
