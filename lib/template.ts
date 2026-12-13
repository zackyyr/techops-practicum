// lib/template.ts :
import { LAB_NETWORK } from "@/data/groups";
import type { Allocation } from "@/types";

/** Token yang tersedia untuk teks di data/. */
export function tokensFor(a: Allocation): Record<string, string> {
  return {
    id: a.id,
    code: a.code,
    node: a.node,
    // Kelompok sebelumnya di node yang sama; kosong untuk giliran 1.
    prevId: a.turnOrder[a.turn - 2] ?? "",
    turn: String(a.turn),
    tplVmid: String(a.sourceTemplate.vmid),
    tplName: a.sourceTemplate.name,
    pool: a.pool,
    fullVmid: String(a.fullClone.vmid),
    fullName: a.fullClone.name,
    linkedVmid: String(a.linkedClone.vmid),
    linkedName: a.linkedClone.name,
    user: a.cloudInitUser,
    url: LAB_NETWORK.proxmoxUrl,
    realm: LAB_NETWORK.loginRealm,
  };
}
