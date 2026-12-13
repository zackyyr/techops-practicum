// data/tutorial.ts :
// Isi modal "Cara menggunakan". Gambar dan koordinat highlight dihasilkan oleh
// scripts/generate-tutorial.mjs (public/tutorial/*.webp dan data/tutorialShots.json).
import shots from "@/data/tutorialShots.json";

export interface TutorialStep {
  readonly id: string;
  readonly title: string;
  readonly body: string;
  readonly alt: string;
}

export interface TutorialShot {
  readonly width: number;
  readonly height: number;
  /** Persen (0-100) terhadap gambar: posisi kiri-atas dan ukuran area yang disorot. */
  readonly highlight: { readonly x: number; readonly y: number; readonly w: number; readonly h: number };
}

export const TUTORIAL_STEPS: readonly TutorialStep[] = [
  {
    id: "beranda",
    title: "Pilih kelompokmu di beranda",
    body: "Tabel dikelompokkan per node, jadi kamu langsung tahu node, giliran, dan VMID kelompokmu. Klik baris mana saja untuk membuka halaman kelompok.",
    alt: "Beranda dengan tabel kelompok per node, baris K05 disorot",
  },
  {
    id: "ringkasan",
    title: "Ringkasan dan pindah kelompok",
    body: "Empat kartu merangkum node, VMID full clone, VMID linked clone, dan user Cloud-Init. Salah pilih kelompok? Klik chip kelompok lain di atasnya.",
    alt: "Judul kelompok, chip pindah kelompok, dan empat kartu ringkasan disorot",
  },
  {
    id: "alokasi",
    title: "Nilai sudah terisi, tinggal salin",
    body: "Alokasi dibagi menurut hubungannya: lokasi, full clone, linked clone, dan VM utama. Tekan ikon salin di samping nilai, lalu tempel ke Proxmox.",
    alt: "Kartu alokasi dengan bagian full clone dan tombol salin disorot",
  },
  {
    id: "checklist",
    title: "Ikuti checklist langkah kerja",
    body: "Langkah dibagi per fase. Centang setiap langkah yang selesai. Progres tersimpan di perangkat ini per kelompok, dan bisa direset dengan tombol Reset.",
    alt: "Checklist fase Persiapan dengan satu langkah tercentang disorot",
  },
  {
    id: "ssh",
    title: "Cloud-Init dan perintah SSH",
    body: "Tabel Cloud-Init berisi nilai yang harus diisi di Proxmox. Perintah SSH sudah memakai user kelompokmu; ganti IP_DHCP dengan IP dari Console.",
    alt: "Panel perintah SSH disorot",
  },
  {
    id: "kendala",
    title: "Kena kendala? Cek tabel ini dulu",
    body: "Berisi gejala yang paling sering muncul beserta tindakannya, sudah disesuaikan dengan pool dan user kelompokmu. Jika masih gagal, lapor pengampu.",
    alt: "Tabel kendala umum disorot",
  },
  {
    id: "lipat",
    title: "Lipat bagian yang tidak perlu",
    body: "Setiap bagian di halaman kelompok bisa dilipat. Klik judulnya untuk menutup atau membuka. Ringkasan progres checklist tetap terlihat saat bagiannya terlipat.",
    alt: "Tiga bagian terlipat dengan tanda panah di judulnya, disorot",
  },
  {
    id: "mobile",
    title: "Di HP: pakai tab di bawah",
    body: "Di layar kecil, Alokasi, Checklist, dan Kendala dipisah menjadi tiga tab di bagian bawah layar supaya tidak perlu banyak menggulir.",
    alt: "Tampilan HP dengan tab navigasi bawah disorot",
  },
];

export const TUTORIAL_SHOTS: Readonly<Record<string, TutorialShot>> = shots;
