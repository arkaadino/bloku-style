---
name: bloku-style
description: "Skill produksi animasi pendek 3D bergaya BLOKU (karakter blok/kuboid bertepi membulat tanpa jari, wajah sticker pil + alis balok 3D, material MeshToonMaterial matte, kamera ortografik hangat) menggunakan Remotion + Three.js (@remotion/three / React Three Fiber) dan SFX dari Openverse API. Mencakup alur lengkap: setup proyek Remotion + Three.js, gate konfirmasi cast/MC/latar per episode dengan kontinuitas multi-part (continuity.json), penulisan naskah + pemetaan detik SFX + download Openverse, opsi sketsa storyboard atau langsung preview di Remotion Studio, hingga QA dan render MP4 deterministik. Gunakan saat user menyebut 'bloku-style', 'bloku style', 'animasi bloku', atau ingin membuat video animasi 3D blocky-toon dengan Remotion + Three.js."
license: MIT
metadata:
  author: bloku-style
  version: "1.0.0"
---

# BLOKU Style — Remotion + Three.js + Openverse

Skill produksi video animasi 3D bergaya **BLOKU** (karakter blok kuboid matte, tangan balok tunggal **tanpa jari/jempol**, wajah pil transparan + alis balok 3D, dunia *toon* hangat, kamera ortografik) dibangun di atas **Remotion + Three.js (`@remotion/three`, React Three Fiber)** dengan efek suara rekaman asli dari **Openverse API**.

Skill ini **hanya menyimpan fundamental visual, proporsi, rig, material, pencahayaan, dan aturan blocking** — **bukan** nama karakter, cerita, atau IP tetap. Setiap episode bebas menentukan cast, nama karakter, ada/tidaknya MC, dan latar sendiri.

## Aturan Wajib (Hard Rules)

1. **Jangan memakai nama IP/karakter lama** (`Tiku`, `Bimo`, `Rendi`, `Bagas`, `Fajar`, `Bu Ratna`, `LIKUTIKU`, dll.). Semua nama karakter ditentukan bersama user di Gate Konfirmasi.
2. **Tangan balok tunggal TANPA jari & TANPA jempol.** Gestur ceria hanya dari posisi lengan, *tilt* kepala, alis, dan mulut. Jangan meniru pose jempol terpisah.
3. **Wajib deterministik Remotion.** Semua animasi dan pose digerakkan oleh `useCurrentFrame()`, `useVideoConfig()`, `interpolate()`, dan `spring()`. **Dilarang** memakai `useFrame()`, `Date.now()`, `performance.now()`, atau `Math.random()` tanpa seed.
4. **Stop & Confirm sebelum nulis naskah atau build.** Jangan pernah langsung membuat scene sebelum user mengonfirmasi cast, MC/non-MC, latar episode, dan rencana part.
5. **Satu episode, satu `continuity.json`.** Jika episode dibagi menjadi beberapa part (Part 1, 2, 3...), selalu baca dan perbarui `episodes/<ep>/continuity.json` agar nama karakter, kostum, latar, prop, dan plot tetap nyambung.
6. **Tidak ada watermark & logo pihak ketiga** di dalam dunia 3D maupun sudut frame.
7. **Verifikasi sebelum render final MP4.** Tampilkan storyboard/sketsa (jika diminta) atau buka **Remotion Studio** untuk approval user terlebih dahulu.
8. **Windows PowerShell:** Jika `npm.ps1` / `npx.ps1` diblokir oleh ExecutionPolicy, gunakan `npm.cmd` / `npx.cmd`.

## Alur Kerja (Workflow)

| Tahap | Yang Dilakukan | Gate / Stop | Reference |
| :--- | :--- | :--- | :--- |
| **1. Setup** | Cek/install proyek Remotion + Three.js (`remotion`, `@remotion/cli`, `@remotion/three`, `three`, `@react-three/fiber`), struktur folder, dan standar `1080×1920 @ 30fps`. | — | `references/01-setup.md` |
| **2. Konfirmasi Episode** | Tanya user: nama/daftar karakter (atau mode *no-MC / ensemble*), pemetaan ke archetype rig BLOKU, latar/set **per episode**, dan apakah dibuat 1 video utuh atau multi-part. Buat/update `episodes/<ep>/continuity.json`. | **Wajib tunggu OK user** | `references/04-script-and-continuity.md` |
| **3. Naskah & SFX Openverse** | Susun ide/sinopsis + naskah per shot/detik, petakan cue sheet SFX (`sfx-plan.json`), lalu cari & download SFX berlisensi aman (`cc0`/`by`) via Openverse API menggunakan `scripts/fetch_openverse_sfx.mjs`. | **Tunggu OK naskah & daftar SFX** | `references/04-script-and-continuity.md`, `references/05-sfx-openverse.md` |
| **4. Visual Design (Build Scene)** | Terapkan kanon karakter, wajah, material `MeshToonMaterial`, pencahayaan, kamera ortografik, dan blocking sesuai set. Buat sketsa/storyboard panel dulu **jika user memilihnya**, atau langsung bangun scene 3D untuk preview. | **Preview & approval** | `references/02-world-and-style.md`, `references/03-character-rig.md`, `references/06-animation-and-camera.md` |
| **5. Preview & Render MP4** | Jalankan `npx remotion studio` untuk review timeline & frame kontak. Setelah user setuju, jalankan QA checklist dan render `.mp4` dengan `npx remotion render`. Perbarui `endingState` di `continuity.json` jika ada part lanjutan. | **Wajib OK user sebelum render final** | `references/07-storyboard-and-render.md` |

## Peta File Skill

```text
SKILL.md                               # Alur kerja, hard rules, dan gate konfirmasi
references/
  01-setup.md                          # Install & struktur proyek Remotion + Three.js
  02-world-and-style.md                # Shape language, palet, koordinat, material, lighting, 2D rules
  03-character-rig.md                  # Anatomi BLOKU, proporsi, tangan tanpa jari, wajah, archetype siluet
  04-script-and-continuity.md          # Gate konfirmasi per episode, format naskah, continuity.json multi-part
  05-sfx-openverse.md                  # Pemetaan detik SFX, query Openverse API, lisensi & mixing
  06-animation-and-camera.md           # Target animasi 30fps, kamera ortografik, blocking & staging
  07-storyboard-and-render.md          # Opsi sketsa storyboard, preview Remotion Studio, QA & render MP4
scripts/
  fetch_openverse_sfx.mjs              # CLI Node.js pencari & pengunduh SFX dari Openverse API + lisensi
```

## Quick Start (Untuk Agen)

1. Saat user meminta membuat video baru: baca `references/01-setup.md` dan periksa proyek Remotion yang ada.
2. Sebelum menulis skrip atau kode scene: baca `references/04-script-and-continuity.md` dan lakukan **Gate Konfirmasi**.
3. Jika user meminta **lanjut Part N**: baca `episodes/<ep>/continuity.json` terlebih dahulu sebelum menyusun kelanjutan naskah & blocking.
4. Untuk fetch SFX otomatis:
   ```bash
   node <skill-dir>/scripts/fetch_openverse_sfx.mjs --query "footstep tile" --out public/sfx --name step_tile
   ```
