// lib/buildAllocation.ts :
import { LAB_NETWORK, NODES } from "@/data/groups";
import { GROUP_IDS } from "@/lib/groups";
import type { Allocation, GroupId, NodeConfig } from "@/types";

export interface NodeGroup {
  readonly node: NodeConfig;
  readonly rows: readonly Allocation[];
}

const GROUPS_PER_NODE = 4;

function pad(n: number): string {
  return String(n).padStart(2, "0");
}

function findNode(number: number): NodeConfig {
  const node = NODES.find((n) => number >= n.firstGroup && number <= n.lastGroup);
  if (!node) throw new Error(`Kelompok ${number} tidak punya node`);
  return node;
}

/** Semua nilai turunan dihitung dari nomor kelompok. Jangan hardcode di JSX. */
export function buildAllocation(id: GroupId): Allocation {
  const number = Number.parseInt(id.slice(1), 10);
  const nn = pad(number);
  const code = `k${nn}`;
  const node = findNode(number);
  const turn = ((number - 1) % GROUPS_PER_NODE) + 1;
  const octet = node.mainIpOctets[turn - 1];

  return {
    id,
    number,
    code,
    node: node.name,
    turn,
    turnOrder: GROUP_IDS.filter((g) => {
      const n = Number.parseInt(g.slice(1), 10);
      return n >= node.firstGroup && n <= node.lastGroup;
    }),
    sourceTemplate: { vmid: node.templateVmid, name: node.templateName },
    pool: `techops-${code}`,
    fullClone: { vmid: Number(`21${nn}`), name: `techops-${code}-tpl` },
    linkedClone: { vmid: Number(`31${nn}`), name: `techops-${code}-ci` },
    cloudInitUser: `ops-${code}`,
    ipConfig: LAB_NETWORK.testInstanceIp,
    mainVm: {
      vmid: 1100 + number,
      ip: `${LAB_NETWORK.mainIpPrefix}${octet}`,
    },
  };
}

export function buildAllAllocations(): readonly Allocation[] {
  return GROUP_IDS.map(buildAllocation);
}

/** Semua alokasi dikelompokkan per node, urut giliran. */
export function groupAllocationsByNode(): readonly NodeGroup[] {
  const all = buildAllAllocations();
  return NODES.map((node) => ({
    node,
    rows: all.filter((a) => a.node === node.name),
  }));
}
