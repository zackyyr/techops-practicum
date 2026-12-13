# P05 TechOps Helper (nama kerja: techops-p05-helper)

Konteks penuh untuk Claude Code. Baca seluruh file ini sebelum menulis kode.

## 1. Apa ini

Halaman web kecil untuk membantu mahasiswa kelas TechOps (Pak I Wayan Agus Arimbawa, MPK1300248) mengerjakan Praktikum 5: Template, Clone, dan Cloud-Init di Proxmox Lab-Cluster.
Masalah yang diselesaikan: 12 kelompok, 3 node, ada giliran, dan banyak nilai yang harus dicocokkan per kelompok (VMID 21xx dan 31xx, nama VM, user Cloud-Init, pool). Mahasiswa jadi sering bertanya hal yang sama.

Alur utama: pilih kelompok -> langsung tampil node, giliran, template sumber, VMID, nama VM, user Cloud-Init, IP VM utama, lalu checklist langkah kerja dengan nilai yang sudah terisi sesuai kelompok.

Status: ide sedang diajukan ke Pak Agus (menunggu persetujuan). Jangan deploy publik atau bagikan ke grup sebelum disetujui. Sumber data resmi adalah "Lembar informasi Praktikum 5 TechOps" (10 Des 2026) dan "Panduan Visual Praktikum 05". Halaman ini hanya merapikan, bukan menggantikan.

Pembuat: Zacky (K05, pve2). Bahasa UI: Indonesia, santai tapi sopan.

## 2. Aturan wajib dari Zacky

- Font: Helvetica Neue. Pakai font stack `"Helvetica Neue", Helvetica, Arial, sans-serif` (Helvetica Neue berlisensi, jangan di-bundle; di Windows/Android jatuh ke Arial, itu normal). Atur lewat Tailwind v4 `@theme` (`--font-sans`).
- Skeleton loaders di semua tampilan yang menunggu data/hidrasi (shimmer). Wajib ada `loading.tsx` untuk setiap route. Target: semua konten tampil di bawah 3 detik (cek Lighthouse mobile, LCP < 2s, ukuran JS minimal).
- Security dicek sebelum selesai (lihat bagian 7). Tujuannya: tidak ada yang bisa usil.
- Konten utama dibatasi `max-w-7xl mx-auto`, padding horizontal `px-3` di mobile.
- UI minimalis, dominan putih dan hitam. Branding UNRAM (public/unram.png, versi kecil unram-sm.png): hijau #006633 untuk tombol/aksi utama dan progres, kuning #FFD700 untuk penanda aktif/sorotan (selalu dengan teks hitam, bukan teks kuning di atas putih), merah #E20000 hanya jika benar-perlu. Header memakai lockup logo UNRAM + badge TechOps (components/BrandLockup.tsx). Abu-abu netral untuk sisanya. Komponen interaktif (modal/dialog, dropdown/select, tabs, tooltip, toast, sheet) WAJIB dari shadcn/ui, dan wajib di-install lewat CLI (`npx shadcn@latest add ...`), bukan ditulis ulang tangan.
- Super clean: whitespace lega, hierarki tipografi jelas, tanpa dekorasi berlebihan, tanpa emoji di UI, tanpa gradient, border tipis, radius konsisten.

Aturan umum project Zacky:
- Tombol: `cursor-pointer`, warna bersih dan cerah sesuai branding, hover interaktif, rounded-md atau rounded-lg. Jika ada operasi yang menunggu (mis. salin, simpan), tampilkan spinner.
- Setiap input/form punya placeholder.
- Angka diformat lewat fungsi util (mis. 5000 -> 5.000).
- Modal/drawer/dialog: animasi buka-tutup halus, scroll background dikunci saat terbuka, klik di luar menutup tetapi tanya konfirmasi jika ada yang belum tersimpan.
- Mobile responsive. Di mobile tampilan seperti aplikasi (bottom navigation atau header sederhana), tanpa sidebar. Container dekat ke tepi layar (`p-3`).
- Setiap potongan kode yang ditulis di jawaban/artifact diawali komentar path di baris pertama, mis. `// app/(main)/page.tsx :`.
- Prioritas: clean code, modular, aman dan robust, cepat.
- Pisahkan folder logika bisnis dan UI supaya mudah dirawat.

## 3. Stack

- Next.js (App Router) + TypeScript (strict), Tailwind CSS v4, shadcn/ui, lucide-react.
- Tanpa database dan tanpa backend untuk V1. Data statis, di-generate saat build (static export / SSG).
- Deploy target: Vercel atau Cloudflare Pages (statis).
- Progres checklist disimpan di `localStorage` (per kelompok), dibungkus try/catch (bisa kosong atau melempar error).
- Tanpa analytics pihak ketiga.

## 4. Struktur folder

```
app/
  layout.tsx            font, metadata, noindex, wrapper max-w-7xl
  page.tsx              pilih kelompok (select) + ringkasan
  loading.tsx           skeleton
  kelompok/[id]/page.tsx  halaman kelompok (SSG, generateStaticParams K01-K12)
  kelompok/[id]/loading.tsx
  not-found.tsx
components/ui/          hasil shadcn CLI (jangan diedit selain tema)
components/             komponen UI (NodeGroupTables, GroupSwitcher, AllocationCard, Checklist, CopyButton, TroubleTable, SkeletonXxx)
lib/                    logika bisnis: format, buildAllocation, buildChecklist, storage (localStorage aman)
data/                   groups.ts, steps.ts, troubleshooting.ts (data murni, tanpa logika)
types/                  tipe TS
```
Aturan: `components/` tidak berisi aturan bisnis; `lib/` tidak mengimpor React. Semua nilai turunan (VMID, nama, user) dihitung di `lib/buildAllocation.ts` dari nomor kelompok, bukan di-hardcode di JSX.

## 5. Data (sumber: Lembar informasi P05, 10 Des 2026)

### Jaringan lab
| Parameter | Nilai |
|---|---|
| URL Proxmox | https://techops.ptms3.com |
| Bridge | vmbr0 |
| Subnet | 192.168.2.0/24 |
| Gateway | 192.168.2.1 |
| DNS | 192.168.2.1 |
| IP instance uji 31xx | DHCP (jangan isi IP statis) |

Login mahasiswa: username NIM huruf kecil, realm Proxmox VE authentication server (`pve`), bukan root/`pam`.

### Template sumber per node
| Node | Sumber | Kelompok | Giliran |
|---|---|---|---|
| pve1 | 9001 (tpl-ubuntu2404-pve1) | K01-K04 | K01 -> K02 -> K03 -> K04 |
| pve2 | 9002 (tpl-ubuntu2404-pve2) | K05-K08 | K05 -> K06 -> K07 -> K08 |
| pve3 | 9003 (tpl-ubuntu2404-pve3) | K09-K12 | K09 -> K10 -> K11 -> K12 |

Isi template: Ubuntu Server 24.04 LTS cloud image, disk 12 GiB di local-lvm, 2 vCPU, RAM 2048 MiB, Cloud-Init Drive, NIC VirtIO di vmbr0, console serial. Template hanya terlihat oleh kelompok di node yang sama.

### Alokasi per kelompok (pola)
Untuk kelompok nomor NN (01-12):
- Node: pve1 jika NN 01-04, pve2 jika 05-08, pve3 jika 09-12.
- Giliran: ((NN - 1) mod 4) + 1.
- Pool: `techops-kNN`
- Template latihan (full clone): VMID `21NN`, nama `techops-kNN-tpl`
- Instance uji (linked clone): VMID `31NN`, nama/hostname `techops-kNN-ci`
- User Cloud-Init: `ops-kNN`
- IP Config: DHCP

Contoh K05: pve2, giliran 1, pool techops-k05, 2105 techops-k05-tpl, 3105 techops-k05-ci, user ops-k05.

### IP VM utama 11xx (koreksi Pak Agus)
| Node | Kelompok | VMID utama | IP utama |
|---|---|---|---|
| pve1 | K01-K04 | 1101-1104 | 192.168.2.181-184 |
| pve2 | K05-K08 | 1105-1108 | 192.168.2.185-188 |
| pve3 | K09-K12 | 1109-1112 | 192.168.2.190-193 |

Koreksi: rentang pve2 yang benar 185-188 (IP 192.168.2.189 tidak dialokasikan). IP ini hanya untuk VM utama 11xx, bukan 31xx.

### Waktu sesi
Persiapan 10 menit, demo 15 menit, empat giliran praktik 60 menit (sekitar 15 menit/giliran), evaluasi 15 menit. Satu kelompok aktif per node; kelompok berikutnya mulai clone setelah task storage kelompok sebelumnya selesai (status OK di Tasks).

### Tab Cloud-Init pada VM 31NN
| Kolom | Isi |
|---|---|
| User | ops-kNN |
| Password | opsional, hanya login darurat lewat console, jangan dipakai untuk SSH |
| DNS domain / servers | kosong (pakai dari DHCP) |
| SSH public key | isi techops_lab.pub tiap anggota (satu key per baris) |
| Upgrade packages | default |
| IP Config (net0) | IPv4 DHCP, IPv6 kosong |

Setelah terisi: klik Regenerate Image, baru Start.
Cek IP DHCP: buka Console (xterm.js/serial) sejak VM dinyalakan, baca tabel ci-info (IP ens18). SSH:
`ssh -i ~/.ssh/techops_lab -o IdentitiesOnly=yes ops-kNN@IP_DHCP`
IP di Summary Proxmox bisa kosong (belum ada qemu-guest-agent), itu normal. Di laporan, catat IP DHCP dan bandingkan dengan output `ip -br address`.

### Langkah kerja (isi checklist, nilai disesuaikan kelompok)
1. Login ke https://techops.ptms3.com dengan akun pribadi (realm pve). Pastikan template 900x node sendiri terlihat. Jika tidak: logout lalu login lagi.
2. Giliran 1: mulai begitu praktikum dibuka. Giliran 2-4: mulai clone setelah kelompok sebelumnya di node yang sama selesai (task clone berstatus OK di panel Tasks).
3. Full clone template 900x: Mode Full Clone, Target Storage local-lvm, VMID 21NN, nama techops-kNN-tpl, Resource Pool techops-kNN, target node = node template. Catat waktu mulai dan selesai dari panel Tasks.
4. Pastikan 21NN stopped, lalu More -> Convert to template (hanya 21NN milik kelompok).
5. Linked clone dari 21NN (bukan dari 900x): Mode Linked Clone, VMID 31NN, nama techops-kNN-ci, pool techops-kNN.
6. Isi tab Cloud-Init 31NN (tabel di atas), klik Regenerate Image.
7. Start 31NN, baca IP DHCP di Console.
8. SSH ke instance, jalankan `ip -br address`, bandingkan dengan IP DHCP.
9. Simpan bukti: parameter dan task full clone, ikon template 21NN, linked clone, Cloud-Init, IP, SSH berhasil. Satu PDF kelompok berisi bukti aktual dan analisis.
10. Pembersihan setelah diperiksa pengampu: hapus 31NN dulu, lalu 21NN. Centang Purge from job configurations dan pastikan VMID serta pool cocok sebelum konfirmasi.

### Peringatan (tampilkan sebagai catatan)
- Isi Resource Pool techops-kNN di dialog Clone (21NN dan 31NN), kalau tidak: "Permission check failed".
- Target node harus sama dengan node template (local-lvm per node, clone lintas node tidak bisa).
- Cek VMID sebelum klik Clone.
- Jangan mengubah atau menghapus template sumber 9001-9003.
- Jangan Start 31NN sebelum Cloud-Init diisi dan Regenerate Image diklik.
- Jangan clone bertumpuk di node yang sama (HDD).

### Troubleshooting
| Gejala | Tindakan |
|---|---|
| Template 900x tidak terlihat | Logout lalu login lagi; pastikan akun pribadi, realm benar, dan node kelompok sendiri |
| Clone gagal: Permission check failed | Pastikan Resource Pool techops-kNN dan VMID sesuai tabel |
| Console hitam | Gunakan Console xterm.js (serial), tekan Enter |
| Tidak dapat IP DHCP | Pastikan net0 vmbr0 dan IP Config DHCP, Regenerate Image, reboot; lapor pengampu jika tetap gagal |
| SSH ditolak (publickey) | Pastikan user ops-kNN, key .pub yang benar, dan Regenerate Image sebelum Start pertama |
| Belum tahu kapan giliran | Lihat panel Tasks di node kelompok sebelum kamu; mulai setelah task clone-nya OK |

## 6. Fitur V1 (scope)

- Pilih kelompok lewat tabel yang barisnya bisa diklik, dikelompokkan per node (keputusan Zacky: bukan dropdown/Select). Di halaman kelompok, pindah kelompok lewat chip tautan (GroupSwitcher).
- Kartu alokasi: node, giliran, template sumber, pool, VMID 21NN/31NN, nama VM, user Cloud-Init, IP VM utama. Tiap nilai punya tombol salin (ikon, feedback "Tersalin").
- Checklist langkah (shadcn Checkbox) dengan nilai terisi, progres tersimpan per kelompok di localStorage.
- Perintah SSH siap salin dengan `ops-kNN`.
- Tab: Alokasi, Checklist, Kendala (shadcn Tabs). Dialog konfirmasi untuk reset progres.
- Tampilan semua kelompok (tabel 12 baris, tanpa pagination karena <= 15 baris).
- Footer: "Sumber: Lembar informasi Praktikum 5 TechOps, 10 Des 2026. Ini bukan panduan resmi; rujukan utama tetap dari pengampu." plus tanggal pembaruan data.
- Skeleton shimmer di semua loading.tsx dan saat hidrasi localStorage.

Bukan scope V1 (jangan dibuat): login, database, status giliran real-time, upload laporan, koneksi ke API Proxmox. Status giliran real-time hanya jika Pak Agus meminta (V2, Supabase, admin hanya pengampu).

## 7. Security checklist (wajib lulus sebelum selesai)

- Statis penuh: tidak ada API route, server action, atau input yang dikirim ke server. Tidak ada secret, token, password, atau kredensial apa pun di repo/env/bundle. Jangan pernah menaruh password akun, key SSH, atau root.
- Data hanya yang memang ada di lembar info mahasiswa. Jangan tambah detail internal (topologi, kredensial, admin).
- Security headers lewat `next.config.ts`/`headers()` atau `vercel.json`: Content-Security-Policy ketat (default-src 'self'; tanpa inline script jika memungkinkan; frame-ancestors 'none'), X-Content-Type-Options nosniff, Referrer-Policy strict-origin-when-cross-origin, Permissions-Policy kosong, X-Frame-Options DENY, HSTS.
- `robots`: noindex, nofollow (`metadata.robots`) dan `robots.txt` disallow; jangan ada sitemap.
- Tanpa `dangerouslySetInnerHTML`, tanpa `eval`; semua nilai turunan divalidasi (id kelompok hanya K01-K12 lewat whitelist; selain itu `notFound()`).
- localStorage hanya berisi status centang; parse dengan try/catch dan validasi skema (jika rusak, abaikan dan reset).
- Dependensi minimal; jalankan `npm audit` dan pastikan tanpa high/critical; kunci versi (lockfile commit).
- Tidak ada pihak ketiga yang dimuat runtime (font lokal/sistem, tanpa CDN, tanpa analytics).
- Opsional, tunggu keputusan Pak Agus: gerbang akses sederhana (mis. kode kelas di sisi klien hanya mengurangi usil iseng, bukan keamanan sungguhan) atau hosting di balik Cloudflare Access.
- Sebelum merge: jalankan `next build`, `npm run lint`, `tsc --noEmit`, Lighthouse (Performance >= 95 mobile, Best Practices 100).

## 8. UI detail

- Warna: background `#ffffff`, teks `#0a0a0a`, primary `#006633`, aksen `#ffd700`, abu `#737373`/`#e5e5e5` untuk border. Dark mode tidak wajib di V1.
- Tombol utama hijau UNRAM, teks putih; hover sedikit lebih terang, transisi 150ms; `cursor-pointer`; rounded-md.
- Tipografi: judul 24-32px semibold, tracking rapat; body 14-16px; mono (`ui-monospace`) hanya untuk VMID dan perintah.
- Skeleton: kotak abu muda dengan shimmer lembut, bentuknya meniru kartu asli (bukan spinner).
- Animasi: fade/slide halus 150-200ms pada dialog dan sheet (bawaan shadcn), hormati `prefers-reduced-motion`.
- Mobile: header ringkas dengan lockup logo + tombol Cara menggunakan; konten satu kolom; tab di bawah sebagai bottom nav (tanpa sidebar). Desktop: satu kolom berurutan (alokasi, checklist, kendala) dengan lebar konten `max-w-4xl` (keputusan Zacky: dua kolom terlalu membingungkan).
- Aksesibilitas: kontras AA, focus ring jelas, label untuk semua kontrol.

## 9. Definition of Done

1. Semua 12 kelompok menghasilkan nilai yang sama persis dengan tabel di bagian 5 (tulis unit test untuk `buildAllocation`, termasuk K05 dan K12).
2. Build statis sukses, semua route SSG.
3. Lighthouse mobile Performance >= 95, semua konten tampil < 3 detik (throttled 4G).
4. Skeleton tampil di setiap loading; tidak ada layout shift besar.
5. Checklist bagian 7 lulus dan hasilnya dilaporkan.
6. Komponen interaktif dari shadcn/ui (sudah di-install lewat CLI).
7. Mobile (375px) dan desktop (1440px) dicek visual.
8. README singkat: cara menjalankan, cara memperbarui data (`data/groups.ts` dan `data/steps.ts`), dan sumber data.

## 10. Hal yang belum diputuskan

- Persetujuan Pak Agus dan apakah halamannya boleh dibagikan ke grup.
- Domain/hosting final.
- Perlu tidaknya gerbang akses (bagian 7).
- Apakah status giliran real-time (V2) diinginkan.