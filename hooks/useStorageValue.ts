// hooks/useStorageValue.ts :
"use client";

import { useSyncExternalStore } from "react";
import { readRaw, subscribeStorage } from "@/lib/storage";

/**
 * Membaca nilai mentah localStorage.
 * undefined = belum hidrasi (server / render pertama), null = kosong. Dipakai untuk menampilkan skeleton.
 */
export function useStorageValue(key: string): string | null | undefined {
  return useSyncExternalStore(
    subscribeStorage,
    () => readRaw(key),
    () => undefined,
  );
}
