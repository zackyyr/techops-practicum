// lib/groups.ts :
import { GROUP_COUNT } from "@/data/groups";
import type { GroupId } from "@/types";

/** Daftar id kelompok resmi (whitelist): K01 sampai K12. */
export const GROUP_IDS: readonly GroupId[] = Array.from(
  { length: GROUP_COUNT },
  (_, index) => `K${String(index + 1).padStart(2, "0")}` as GroupId,
);

const GROUP_ID_SET: ReadonlySet<string> = new Set(GROUP_IDS);

/** Validasi input apa pun menjadi GroupId. Mengembalikan null jika bukan K01-K12 (huruf besar persis). */
export function parseGroupId(raw: unknown): GroupId | null {
  if (typeof raw !== "string") return null;
  return GROUP_ID_SET.has(raw) ? (raw as GroupId) : null;
}
