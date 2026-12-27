# 05 · Pemetaan Detik SFX & Download Openverse

Semua efek suara (SFX) menggunakan rekaman asli berlisensi terbuka dari **Openverse API** (`https://api.openverse.org/v1/audio/`).

## 1. Format Cue Sheet (`episodes/<ep>/sfx-plan.json`)

Sebelum mengunduh file audio, susun dulu daftar cue SFX sesuai detik & frame dari naskah:

```json
{
  "episodeId": "ep01",
  "part": 1,
  "fps": 30,
  "cues": [
    {
      "id": "door_open_1",
      "timeSec": 0.4,
      "frame": 12,
      "query": "wooden door open creak",
      "purpose": "Hook pintu terbuka",
      "volume": 0.75,
      "maxDurationSec": 3.0,
      "file": "public/sfx/door_open_1.mp3",
      "license": "cc0",
      "attribution": ""
    }
  ]
}
```

## 2. Mengunduh SFX via Script

Gunakan helper Node.js bawaan skill ini (tanpa butuh Python tambahan):

```bash
node <skill-dir>/scripts/fetch_openverse_sfx.mjs --query "wooden door open" --out public/sfx --name door_open_1
```

Opsi lengkap:
- `--query "<kata kunci>"` — kata kunci pencarian bahasa Inggris (hasil Openverse jauh lebih lengkap dalam bahasa Inggris).
- `--out <folder>` — folder tujuan (default: `public/sfx`).
- `--name <basename>` — nama file tanpa ekstensi.
- `--license <list>` — filter lisensi dipisah koma (default: `cc0,by` agar aman dipakai komersial/YouTube/TikTok).
- `--max-duration <detik>` — batas durasi audio dalam detik (opsional, mis. `5` agar tidak mengunduh ambience 10 menit untuk SFX singkat).
- `--limit <n>` — jumlah kandidat yang ditampilkan (default: `5`).
- `--dry-run` — tampilkan kandidat & URL tanpa mengunduh.

Script akan mengunduh file terbaik ke `<out>/<name>.<ext>` dan menyimpan metadata lisensi di `<out>/<name>.meta.json` (berisi `title`, `creator`, `license`, `license_url`, `foreign_landing_url`, `duration_ms`).

## 3. Tips Menyusun Query Openverse

- **Pendek & deskriptif:** pakai 2–4 kata benda/aksi dalam bahasa Inggris (`"phone notification chime"`, `"cartoon pop"`, `"ceramic mug clink"`, `"footsteps tile"`, `"room ambience quiet"`).
- **Hindari kata terlalu abstrak:** jangan `"funny sound"`, pakai `"boing spring"` atau `"slide whistle"`.
- **Ambience vs Spot SFX:** gunakan `--max-duration 6` untuk spot SFX (klik, langkah, pintu, notif); tanpa batas kecil untuk ambience ruangan/halaman.

## 4. Pemasangan & Mixing di Remotion

Pasang SFX dengan komponen `<Audio>` dan `<Sequence>` dari `remotion` sesuai `frame`:

```tsx
import { Audio, Sequence, staticFile } from 'remotion';

<Sequence from={12} durationInFrames={90}>
  <Audio src={staticFile('sfx/door_open_1.mp3')} volume={0.75} />
</Sequence>
```

**Panduan level volume (relatif):**
- **Voice-Over (VO):** `1.0` (prioritas utama)
- **Spot SFX (pintu, notif, pop):** `0.55 – 0.85`
- **Ambience (angin, kota, kamar):** `0.10 – 0.25`
- **BGM (musik latar, jika ada):** `0.12 – 0.22` (turunkan/duck saat ada dialog)

> **Catatan lisensi:** Jika `license` adalah `by` (CC BY), simpan kredit `title` + `creator` + `license_url` di deskripsi video atau file `credits.md`. Untuk bebas atribusi, prioritaskan `cc0`.
