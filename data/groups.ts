// data/groups.ts :
// Data murni dari "Lembar informasi Praktikum 5 TechOps" (10 Des 2026). Tanpa logika.
import type { LabNetwork, NodeConfig } from "@/types";

export const DATA_UPDATED_AT = "10 Des 2026";

export const GROUP_COUNT = 12;

export const LAB_NETWORK: LabNetwork = {
  proxmoxUrl: "https://techops.ptms3.com",
  loginRealm: "Proxmox VE authentication server (pve)",
  bridge: "vmbr0",
  subnet: "192.168.2.0/24",
  gateway: "192.168.2.1",
  dns: "192.168.2.1",
  testInstanceIp: "DHCP",
  mainIpPrefix: "192.168.2.",
};

// Koreksi Pak Agus: rentang pve2 adalah 185-188 (189 tidak dialokasikan), pve3 mulai 190.
export const NODES: readonly NodeConfig[] = [
  {
    name: "pve1",
    firstGroup: 1,
    lastGroup: 4,
    templateVmid: 9001,
    templateName: "tpl-ubuntu2404-pve1",
    mainIpOctets: [181, 182, 183, 184],
  },
  {
    name: "pve2",
    firstGroup: 5,
    lastGroup: 8,
    templateVmid: 9002,
    templateName: "tpl-ubuntu2404-pve2",
    mainIpOctets: [185, 186, 187, 188],
  },
  {
    name: "pve3",
    firstGroup: 9,
    lastGroup: 12,
    templateVmid: 9003,
    templateName: "tpl-ubuntu2404-pve3",
    mainIpOctets: [190, 191, 192, 193],
  },
];

export const TEMPLATE_SPEC =
  "Ubuntu Server 24.04 LTS cloud image, disk 12 GiB di local-lvm, 2 vCPU, RAM 2048 MiB, Cloud-Init Drive, NIC VirtIO di vmbr0, console serial.";
