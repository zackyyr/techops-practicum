// lib/buildAllocation.test.ts :
import { describe, expect, it } from "vitest";
import { buildAllocation, buildAllAllocations } from "@/lib/buildAllocation";
import {
  buildChecklist,
  buildCloudInit,
  buildSshCommand,
  buildTroubleshooting,
  buildWarnings,
} from "@/lib/buildChecklist";
import { formatNumber } from "@/lib/format";
import { GROUP_IDS, parseGroupId } from "@/lib/groups";
import { parseProgress, serializeProgress } from "@/lib/storage";

// Tabel acuan ditulis manual dari CLAUDE.md bagian 5 (bukan dihitung ulang).
const EXPECTED = [
  ["K01", "pve1", 1, 9001, 1101, "192.168.2.181"],
  ["K02", "pve1", 2, 9001, 1102, "192.168.2.182"],
  ["K03", "pve1", 3, 9001, 1103, "192.168.2.183"],
  ["K04", "pve1", 4, 9001, 1104, "192.168.2.184"],
  ["K05", "pve2", 1, 9002, 1105, "192.168.2.185"],
  ["K06", "pve2", 2, 9002, 1106, "192.168.2.186"],
  ["K07", "pve2", 3, 9002, 1107, "192.168.2.187"],
  ["K08", "pve2", 4, 9002, 1108, "192.168.2.188"],
  ["K09", "pve3", 1, 9003, 1109, "192.168.2.190"],
  ["K10", "pve3", 2, 9003, 1110, "192.168.2.191"],
  ["K11", "pve3", 3, 9003, 1111, "192.168.2.192"],
  ["K12", "pve3", 4, 9003, 1112, "192.168.2.193"],
] as const;

describe("buildAllocation", () => {
  it.each(EXPECTED)("%s -> %s giliran %i", (id, node, turn, tpl, mainVmid, ip) => {
    const nn = id.slice(1);
    const a = buildAllocation(id);
    expect(a.node).toBe(node);
    expect(a.turn).toBe(turn);
    expect(a.sourceTemplate.vmid).toBe(tpl);
    expect(a.sourceTemplate.name).toBe(`tpl-ubuntu2404-${node}`);
    expect(a.pool).toBe(`techops-k${nn}`);
    expect(a.fullClone).toEqual({ vmid: Number(`21${nn}`), name: `techops-k${nn}-tpl` });
    expect(a.linkedClone).toEqual({ vmid: Number(`31${nn}`), name: `techops-k${nn}-ci` });
    expect(a.cloudInitUser).toBe(`ops-k${nn}`);
    expect(a.ipConfig).toBe("DHCP");
    expect(a.mainVm).toEqual({ vmid: mainVmid, ip });
  });

  it("K05 sama persis dengan contoh di lembar info", () => {
    const a = buildAllocation("K05");
    expect(a.node).toBe("pve2");
    expect(a.turn).toBe(1);
    expect(a.pool).toBe("techops-k05");
    expect(a.fullClone.vmid).toBe(2105);
    expect(a.fullClone.name).toBe("techops-k05-tpl");
    expect(a.linkedClone.vmid).toBe(3105);
    expect(a.linkedClone.name).toBe("techops-k05-ci");
    expect(a.cloudInitUser).toBe("ops-k05");
    expect(a.turnOrder).toEqual(["K05", "K06", "K07", "K08"]);
  });

  it("K12 adalah pve3 giliran 4", () => {
    const a = buildAllocation("K12");
    expect(a.node).toBe("pve3");
    expect(a.turn).toBe(4);
    expect(a.fullClone.vmid).toBe(2112);
    expect(a.linkedClone.vmid).toBe(3112);
    expect(a.mainVm.ip).toBe("192.168.2.193");
    expect(a.turnOrder).toEqual(["K09", "K10", "K11", "K12"]);
  });

  it("IP 192.168.2.189 tidak pernah dialokasikan", () => {
    const ips = buildAllAllocations().map((a) => a.mainVm.ip);
    expect(ips).not.toContain("192.168.2.189");
    expect(new Set(ips).size).toBe(12);
  });
});

describe("konten turunan", () => {
  it("semua token terisi untuk 12 kelompok", () => {
    for (const id of GROUP_IDS) {
      const a = buildAllocation(id);
      const text = JSON.stringify([
        buildChecklist(a),
        buildWarnings(a),
        buildTroubleshooting(a),
        buildCloudInit(a),
        buildSshCommand(a),
      ]);
      expect(text).not.toContain("{{");
    }
  });

  it("perintah SSH memakai user kelompok", () => {
    expect(buildSshCommand(buildAllocation("K05"))).toBe(
      "ssh -i ~/.ssh/techops_lab -o IdentitiesOnly=yes ops-k05@IP_DHCP",
    );
  });

  it("checklist K05 memuat VMID dan pool yang benar", () => {
    const steps = buildChecklist(buildAllocation("K05"));
    expect(steps).toHaveLength(10);
    const clone = steps.find((s) => s.id === "full-clone");
    expect(clone?.params.map((p) => p.value)).toContain("2105");
    expect(clone?.params.map((p) => p.value)).toContain("techops-k05");
  });
});

describe("parseGroupId", () => {
  it("menerima K01-K12 saja", () => {
    expect(parseGroupId("K01")).toBe("K01");
    expect(parseGroupId("K12")).toBe("K12");
    for (const bad of ["K00", "K13", "k05", "K5", "K005", " K05", "K05 ", "", "../etc", null, undefined, 5]) {
      expect(parseGroupId(bad)).toBeNull();
    }
  });
});

describe("formatNumber", () => {
  it("memakai titik sebagai pemisah ribuan", () => {
    expect(formatNumber(5000)).toBe("5.000");
    expect(formatNumber(1234567)).toBe("1.234.567");
    expect(formatNumber(12)).toBe("12");
    expect(formatNumber(0)).toBe("0");
    expect(formatNumber(-2500)).toBe("-2.500");
    expect(formatNumber(1.5)).toBe("1,5");
    expect(formatNumber(Number.NaN)).toBe("0");
  });
});

describe("parseProgress", () => {
  const ids = ["a", "b", "c"];
  it("mengabaikan data rusak atau asing", () => {
    expect(parseProgress(null, ids).size).toBe(0);
    expect(parseProgress("{bukan json", ids).size).toBe(0);
    expect(parseProgress('{"a":1}', ids).size).toBe(0);
    expect([...parseProgress('["a","x",5,"c"]', ids)]).toEqual(["a", "c"]);
  });
  it("round-trip", () => {
    expect(parseProgress(serializeProgress(new Set(["b"])), ids).has("b")).toBe(true);
  });
});

describe("buildChecklistPhases / groupAllocationsByNode", () => {
  it("setiap langkah masuk tepat satu fase, urutan terjaga", async () => {
    const { buildChecklistPhases, buildChecklist } = await import("@/lib/buildChecklist");
    const a = buildAllocation("K05");
    const flat = buildChecklistPhases(a).flatMap((p) => p.steps.map((s) => s.id));
    expect(flat).toEqual(buildChecklist(a).map((s) => s.id));
  });
  it("3 node masing-masing 4 kelompok", async () => {
    const { groupAllocationsByNode } = await import("@/lib/buildAllocation");
    const g = groupAllocationsByNode();
    expect(g.map((x) => x.node.name)).toEqual(["pve1", "pve2", "pve3"]);
    expect(g.map((x) => x.rows.map((r) => r.id).join(","))).toEqual([
      "K01,K02,K03,K04",
      "K05,K06,K07,K08",
      "K09,K10,K11,K12",
    ]);
  });
});

describe("langkah 2 (urutan giliran)", () => {
  const body = async (id: "K05" | "K06" | "K12" | "K01" | "K09") => {
    const { buildChecklist } = await import("@/lib/buildChecklist");
    return buildChecklist(buildAllocation(id)).find((s) => s.id === "wait-slot")!.body;
  };
  it("giliran 1 tidak menunggu kelompok lain", async () => {
    for (const id of ["K01", "K05", "K09"] as const) {
      expect(await body(id)).toBe(
        `Kelompok ${id} giliran pertama di node ${buildAllocation(id).node}. Kamu bisa mulai begitu praktikum dibuka.`,
      );
    }
  });
  it("K06 menunggu K05, K12 menunggu K11", async () => {
    expect(await body("K06")).toBe(
      "Kelompok K06 mendapat giliran 2 di node pve2. Mulai clone setelah kelompok sebelum kamu di node ini (K05) selesai, yaitu task clone-nya berstatus OK di panel Tasks.",
    );
    expect(await body("K12")).toBe(
      "Kelompok K12 mendapat giliran 4 di node pve3. Mulai clone setelah kelompok sebelum kamu di node ini (K11) selesai, yaitu task clone-nya berstatus OK di panel Tasks.",
    );
  });
  it("tidak ada lagi aturan 'pengampu menyatakan slot siap'", async () => {
    const { buildChecklist } = await import("@/lib/buildChecklist");
    for (const id of GROUP_IDS) {
      expect(JSON.stringify(buildChecklist(buildAllocation(id)))).not.toMatch(/menyatakan slot/);
    }
  });
});
