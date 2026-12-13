// data/troubleshooting.ts :
import type { TroubleTemplate } from "@/types";

export const TROUBLESHOOTING: readonly TroubleTemplate[] = [
  {
    symptom: "Template {{tplVmid}} tidak terlihat",
    action:
      "Logout lalu login lagi. Pastikan akun pribadi, realm benar, dan node kelompok sendiri ({{node}}).",
  },
  {
    symptom: "Clone gagal: Permission check failed",
    action: "Pastikan Resource Pool {{pool}} dan VMID sesuai tabel.",
  },
  {
    symptom: "Console hitam",
    action: "Gunakan Console xterm.js (serial), lalu tekan Enter.",
  },
  {
    symptom: "Tidak dapat IP DHCP",
    action:
      "Pastikan net0 vmbr0 dan IP Config DHCP, Regenerate Image, lalu reboot. Lapor pengampu jika tetap gagal.",
  },
  {
    symptom: "SSH ditolak (publickey)",
    action:
      "Pastikan user {{user}}, key .pub yang benar, dan Regenerate Image dilakukan sebelum Start pertama.",
  },
  {
    symptom: "Belum tahu kapan giliran",
    action:
      "Lihat panel Tasks di node kelompok sebelum kamu; mulai setelah task clone-nya OK.",
  },
];
