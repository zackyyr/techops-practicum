// types/index.ts :

/** Id kelompok yang valid, mis. "K05". Hanya dibuat lewat `parseGroupId`. */
export type GroupId = `K${string}`;

export type NodeName = "pve1" | "pve2" | "pve3";

export interface NodeConfig {
  readonly name: NodeName;
  /** Nomor kelompok pertama dan terakhir di node ini (inklusif). */
  readonly firstGroup: number;
  readonly lastGroup: number;
  readonly templateVmid: number;
  readonly templateName: string;
  /** Oktet terakhir IP VM utama 11xx, urut menurut giliran 1..4. */
  readonly mainIpOctets: readonly number[];
}

export interface LabNetwork {
  readonly proxmoxUrl: string;
  readonly loginRealm: string;
  readonly bridge: string;
  readonly subnet: string;
  readonly gateway: string;
  readonly dns: string;
  readonly testInstanceIp: string;
  readonly mainIpPrefix: string;
}

export interface Allocation {
  readonly id: GroupId;
  readonly number: number;
  /** Kode huruf kecil, mis. "k05". */
  readonly code: string;
  readonly node: NodeName;
  readonly turn: number;
  readonly turnOrder: readonly GroupId[];
  readonly sourceTemplate: { readonly vmid: number; readonly name: string };
  readonly pool: string;
  readonly fullClone: { readonly vmid: number; readonly name: string };
  readonly linkedClone: { readonly vmid: number; readonly name: string };
  readonly cloudInitUser: string;
  readonly ipConfig: string;
  readonly mainVm: { readonly vmid: number; readonly ip: string };
}

export interface StepParamTemplate {
  readonly label: string;
  readonly value: string;
  readonly copy?: boolean;
}

export interface PhaseTemplate {
  readonly id: string;
  readonly label: string;
  readonly hint: string;
}

export interface ChecklistPhase {
  readonly id: string;
  readonly label: string;
  readonly hint: string;
  readonly steps: readonly ChecklistStep[];
}

export interface StepTemplate {
  readonly id: string;
  readonly phase: string;
  readonly title: string;
  readonly body: string;
  /** Pengganti body untuk kelompok giliran 1 (tidak ada kelompok sebelumnya). */
  readonly bodyFirstTurn?: string;
  readonly params?: readonly StepParamTemplate[];
  readonly command?: string;
}

export interface ChecklistStep {
  readonly id: string;
  readonly phase: string;
  readonly title: string;
  readonly body: string;
  readonly params: readonly StepParamTemplate[];
  readonly command?: string;
}

export interface TroubleTemplate {
  readonly symptom: string;
  readonly action: string;
}

export interface TroubleRow {
  readonly symptom: string;
  readonly action: string;
}

export interface CloudInitRow {
  readonly field: string;
  readonly value: string;
}

export interface SessionPhase {
  readonly label: string;
  readonly minutes: number;
}
