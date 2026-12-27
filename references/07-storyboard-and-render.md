# 07 · Sketsa Storyboard, Preview Remotion & Render MP4

## 1. Opsi Pre-Visualization (Pilih Salah Satu di Tahap 4)

### Opsi A — Sketsa Storyboard Dulu
Cocok untuk episode cerita panjang atau shot rumit sebelum menghabiskan waktu membangun seluruh 3D scene:
- Buat 1 panel ringkas per shot kunci (bisa berupa SVG/HTML grid storyboard di Remotion, markdown diagram blocking atas/depan, atau gambar sketsa jika alat image-gen tersedia).
- Setiap panel wajib memuat: **nomor shot**, **rentang detik/frame**, **framing kamera** (Wide/Medium/Close-up), **posisi & ekspresi karakter**, serta **cue SFX**.
- Tunggu approval user atas alur panel sebelum lanjut membangun animasi 3D penuh.

### Opsi B — Langsung Video Preview (Remotion Studio)
Cocok jika episode pendek atau set sudah siap:
- Bangun scene 3D deterministik di Remotion, pasang SFX yang sudah diunduh dari Openverse.
- Jalankan preview interaktif:
  ```bash
  npx remotion studio
  ```
  *(Windows PowerShell bila `.ps1` diblokir: `npx.cmd remotion studio`)*
- Beri tahu user komposisi mana yang perlu dicek dan minta catatan revisi berdasarkan nomor detik/frame.

## 2. QA Checklist Sebelum Render Final

Periksa di **Remotion Studio** dan (jika perlu) render 2–4 *still frame* di titik kritis (frame awal, apex gesture, kontak lantai/duduk, frame akhir):

- [ ] **Tangan balok tunggal:** tidak ada jari atau jempol terpisah.
- [ ] **Nama & kontinuitas:** nama karakter, kostum, latar, dan prop cocok dengan `episodes/<ep>/continuity.json`.
- [ ] **Kontak & kedalaman:** telapak kaki/alas pot/kaki furnitur menempel lantai (`±0.005`), tidak melayang atau tenggelam.
- [ ] **Sambungan bahu & wajah:** tidak ada celah bahu, poni tidak menutupi alis saat ekspresi tinggi (`shock`), tidak ada z-fighting di sepatu/panel kain.
- [ ] **Kamera & crop `9:16`:** mata dan ekspresi terbaca jelas di ukuran ponsel (`height ~360 px`), tidak terlihat tepi dinding/void.
- [ ] **Deterministik:** render ulang satu frame yang sama secara acak menghasilkan gambar identik.
- [ ] **Audio & SFX:** setiap SFX terpasang sesuai `sfx-plan.json`, tidak clipping, volume VO dominan bila ada VO.
- [ ] **Layar bersih:** tidak ada watermark atau logo pihak ketiga.

## 3. Render Final MP4

Hanya jalankan setelah user menyetujui preview:

```bash
npx remotion render <CompositionId> out/<ep>-part<N>.mp4
```

Contoh render still untuk inspeksi cepat satu frame:

```bash
npx remotion still <CompositionId> out/check-f120.png --frame=120
```

## 4. Setelah Render Selesai

1. Laporkan lokasi file `.mp4`, durasi, resolusi, FPS, dan daftar kredit SFX berlisensi **CC BY** (jika ada).
2. Perbarui `episodes/<ep>/continuity.json` dengan `summary` dan `endingState` terbaru agar **Part N+1** bisa langsung menyambung.
