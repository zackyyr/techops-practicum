# TechOps P05 Helper

Halaman statis untuk membantu mahasiswa TechOps (MPK1300248) mengerjakan Praktikum 5: Template, Clone, dan Cloud-Init di Proxmox Lab-Cluster. Pilih kelompok, lalu lihat node, giliran, VMID, nama VM, user Cloud-Init, IP VM utama, dan checklist langkah kerja dengan nilai yang sudah terisi.

Status: menunggu persetujuan pengampu. Jangan deploy publik atau bagikan sebelum disetujui. Konteks lengkap ada di [CLAUDE.md](CLAUDE.md).

## Menjalankan

```bash
npm install
npm run dev      # http://localhost:3000
npm run check    # typecheck + lint + test + build statis (hasil di out/)
```

Perintah terpisah: `npm run typecheck`, `npm run lint`, `npm test`, `npm run build`.

## Memperbarui data

Semua teks dan angka ada di `data/` (data murni, tanpa logika). Nilai turunan per kelompok dihitung di `lib/buildAllocation.ts`.

- `data/groups.ts`: jaringan lab, node, template sumber, rentang IP VM utama, tanggal pembaruan (`DATA_UPDATED_AT`).
- `data/steps.ts`: langkah checklist, peringatan, tabel Cloud-Init, waktu sesi. Token `{{nama}}` diisi dari alokasi kelompok (daftar token di `lib/template.ts`).
- `data/troubleshooting.ts`: tabel kendala.

Setelah mengubah data, jalankan `npm test`. Tabel acuan di `lib/buildAllocation.test.ts` ditulis manual dari lembar info, jadi tes akan gagal jika ada nilai yang bergeser.

## Modal "Cara menggunakan"

Teks langkah ada di `data/tutorial.ts`. Gambar (`public/tutorial/*.webp`) dan koordinat highlight (`data/tutorialShots.json`) dibuat otomatis dari build statis. Jalankan ulang setiap tampilan halaman berubah:

```bash
npm run build
npm i --no-save puppeteer-core sharp
CHROME_PATH="/path/ke/chrome" node scripts/generate-tutorial.mjs
npm run build
```

## Struktur

`app/` route dan layout, `components/` UI (`components/ui/` hasil shadcn CLI), `lib/` logika bisnis tanpa React, `hooks/` hook React, `data/` data statis, `types/` tipe TS.

Tambah komponen shadcn hanya lewat CLI: `npx shadcn@latest add <nama>`.

## Deploy dan keamanan

Build statis (`output: "export"`), tanpa server, API route, database, atau analytics. Header keamanan ada di `vercel.json` (Vercel) dan `public/_headers` (Cloudflare Pages); isi keduanya harus sama. CSP memakai `'unsafe-inline'` untuk script dan style karena Next.js menyisipkan script hidrasi inline di export statis. Halaman `noindex` dan `robots.txt` melarang semua crawler. Font memakai stack sistem `"Helvetica Neue", Helvetica, Arial, sans-serif` (tidak di-bundle).

## Sumber data

Lembar informasi Praktikum 5 TechOps (10 Des 2026) dan Panduan Visual Praktikum 05, termasuk koreksi rentang IP pve2 (185-188). Halaman ini bukan panduan resmi; rujukan utama tetap dari pengampu.
