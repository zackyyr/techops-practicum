// lib/storage.ts :
// localStorage aman: bisa kosong, penuh, diblokir, atau berisi data rusak. Tidak mengimpor React.
import type { GroupId } from "@/types";

const PREFIX = "techops-p05:v1";
const CHANGE_EVENT = "techops-p05:change";
const MAX_RAW_LENGTH = 4096;

export const progressKey = (id: GroupId): string => `${PREFIX}:progress:${id}`;

export function readRaw(key: string): string | null {
  try {
    const value = window.localStorage.getItem(key);
    return value !== null && value.length <= MAX_RAW_LENGTH ? value : null;
  } catch {
    return null;
  }
}

export function writeRaw(key: string, value: string): void {
  try {
    window.localStorage.setItem(key, value);
  } catch {
    // Penyimpanan penuh atau diblokir: abaikan, aplikasi tetap jalan tanpa persistensi.
  }
  notify();
}

export function removeRaw(key: string): void {
  try {
    window.localStorage.removeItem(key);
  } catch {
    // diabaikan
  }
  notify();
}

function notify(): void {
  window.dispatchEvent(new Event(CHANGE_EVENT));
}

/** Untuk useSyncExternalStore. */
export function subscribeStorage(callback: () => void): () => void {
  window.addEventListener(CHANGE_EVENT, callback);
  window.addEventListener("storage", callback);
  return () => {
    window.removeEventListener(CHANGE_EVENT, callback);
    window.removeEventListener("storage", callback);
  };
}

/** Parse daftar id langkah yang dicentang. Skema rusak atau id asing diabaikan. */
export function parseProgress(
  raw: string | null,
  validIds: readonly string[],
): ReadonlySet<string> {
  if (raw === null) return new Set();
  try {
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) return new Set();
    const valid = new Set(validIds);
    return new Set(
      parsed.filter((v): v is string => typeof v === "string" && valid.has(v)),
    );
  } catch {
    return new Set();
  }
}

export function serializeProgress(done: ReadonlySet<string>): string {
  return JSON.stringify([...done]);
}
