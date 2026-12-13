// data/steps.ts :
// Data murni. Token {{nama}} diisi oleh lib/buildChecklist dari alokasi kelompok.
import type {
  CloudInitRow,
  PhaseTemplate,
  SessionPhase,
  StepTemplate,
} from "@/types";

export const PHASES: readonly PhaseTemplate[] = [
  { id: "persiapan", label: "Persiapan", hint: "Masuk dan tunggu giliran" },
  { id: "clone", label: "Template dan clone", hint: "Full clone, jadikan template, lalu linked clone" },
  { id: "cloud-init", label: "Cloud-Init dan akses", hint: "Isi Cloud-Init, nyalakan, lalu SSH" },
  { id: "penutup", label: "Bukti dan pembersihan", hint: "Dokumentasi dan hapus VM setelah diperiksa" },
];

export const STEPS: readonly StepTemplate[] = [
  {
    id: "login",
    phase: "persiapan",
    title: "Login ke Proxmox",
    body: "Buka {{url}} dengan akun pribadi (username NIM huruf kecil, realm {{realm}}), bukan root atau pam. Pastikan template {{tplVmid}} di node {{node}} terlihat. Jika tidak terlihat, logout lalu login lagi.",
  },
  {
    id: "wait-slot",
    phase: "persiapan",
    title: "Tunggu slot giliran",
    body: "Kelompok {{id}} mendapat giliran {{turn}} di node {{node}}. Mulai clone setelah kelompok sebelum kamu di node ini ({{prevId}}) selesai, yaitu task clone-nya berstatus OK di panel Tasks.",
    bodyFirstTurn: "Kelompok {{id}} giliran pertama di node {{node}}. Kamu bisa mulai begitu praktikum dibuka.",
  },
  {
    id: "full-clone",
    phase: "clone",
    title: "Full clone template {{tplVmid}}",
    body: "Catat waktu mulai dan selesai dari panel Tasks.",
    params: [
      { label: "Mode", value: "Full Clone" },
      { label: "Target Storage", value: "local-lvm" },
      { label: "VMID", value: "{{fullVmid}}", copy: true },
      { label: "Nama", value: "{{fullName}}", copy: true },
      { label: "Resource Pool", value: "{{pool}}", copy: true },
      { label: "Target node", value: "{{node}}" },
    ],
  },
  {
    id: "convert-template",
    phase: "clone",
    title: "Ubah {{fullVmid}} menjadi template",
    body: "Pastikan {{fullVmid}} berstatus stopped, lalu More, Convert to template. Hanya untuk {{fullVmid}} milik kelompok.",
  },
  {
    id: "linked-clone",
    phase: "clone",
    title: "Linked clone dari {{fullVmid}}",
    body: "Sumber clone adalah {{fullVmid}}, bukan {{tplVmid}}.",
    params: [
      { label: "Mode", value: "Linked Clone" },
      { label: "VMID", value: "{{linkedVmid}}", copy: true },
      { label: "Nama", value: "{{linkedName}}", copy: true },
      { label: "Resource Pool", value: "{{pool}}", copy: true },
    ],
  },
  {
    id: "cloud-init",
    phase: "cloud-init",
    title: "Isi Cloud-Init {{linkedVmid}}",
    body: "Isi tab Cloud-Init sesuai tabel di tab Alokasi (user {{user}}, IP Config DHCP, SSH public key tiap anggota), lalu klik Regenerate Image.",
  },
  {
    id: "start-console",
    phase: "cloud-init",
    title: "Start {{linkedVmid}} dan baca IP",
    body: "Buka Console (xterm.js atau serial) sejak VM dinyalakan, lalu baca IP ens18 pada tabel ci-info. IP di Summary yang kosong itu normal.",
  },
  {
    id: "ssh",
    phase: "cloud-init",
    title: "SSH dan bandingkan IP",
    body: "Ganti IP_DHCP dengan IP dari Console. Setelah masuk, jalankan perintah di bawah dan bandingkan dengan IP DHCP.",
    command: "ip -br address",
  },
  {
    id: "evidence",
    phase: "penutup",
    title: "Simpan bukti dan laporan",
    body: "Kumpulkan parameter dan task full clone, ikon template {{fullVmid}}, linked clone, Cloud-Init, IP, dan SSH berhasil. Satu PDF kelompok berisi bukti aktual dan analisis.",
  },
  {
    id: "cleanup",
    phase: "penutup",
    title: "Pembersihan setelah diperiksa",
    body: "Hapus {{linkedVmid}} dulu, lalu {{fullVmid}}. Centang Purge from job configurations dan pastikan VMID serta pool {{pool}} cocok sebelum konfirmasi.",
  },
];

export const WARNINGS: readonly string[] = [
  "Isi Resource Pool {{pool}} di dialog Clone ({{fullVmid}} dan {{linkedVmid}}), kalau tidak akan muncul Permission check failed.",
  "Target node harus sama dengan node template ({{node}}). Clone lintas node tidak bisa karena local-lvm per node.",
  "Cek VMID sebelum klik Clone.",
  "Jangan mengubah atau menghapus template sumber 9001 sampai 9003.",
  "Jangan Start {{linkedVmid}} sebelum Cloud-Init diisi dan Regenerate Image diklik.",
  "Jangan clone bertumpuk di node yang sama (HDD).",
];

export const CLOUD_INIT_FIELDS: readonly CloudInitRow[] = [
  { field: "User", value: "{{user}}" },
  {
    field: "Password",
    value: "Opsional, hanya login darurat lewat console. Jangan dipakai untuk SSH.",
  },
  { field: "DNS domain / servers", value: "Kosong (pakai dari DHCP)" },
  {
    field: "SSH public key",
    value: "Isi techops_lab.pub tiap anggota (satu key per baris)",
  },
  { field: "Upgrade packages", value: "Default" },
  { field: "IP Config (net0)", value: "IPv4 DHCP, IPv6 kosong" },
];

export const SESSION_PHASES: readonly SessionPhase[] = [
  { label: "Persiapan", minutes: 10 },
  { label: "Demo", minutes: 15 },
  { label: "Praktik (4 giliran, sekitar 15 menit per giliran)", minutes: 60 },
  { label: "Evaluasi", minutes: 15 },
];

export const SESSION_NOTE =
  "Satu kelompok aktif per node. Kelompok berikutnya mulai clone setelah task storage kelompok sebelumnya selesai (status OK di Tasks).";

export const SSH_COMMAND_TEMPLATE =
  "ssh -i ~/.ssh/techops_lab -o IdentitiesOnly=yes {{user}}@IP_DHCP";
