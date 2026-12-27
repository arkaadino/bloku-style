# BLOKU Style

Agent skill untuk membuat video animasi pendek 3D bergaya **BLOKU** (karakter blok kuboid matte tanpa jari, wajah pil ekspresif, alis balok 3D, pencahayaan hangat, kamera ortografik) menggunakan **Remotion + Three.js** dan efek suara dari **Openverse API**.

Skill ini berfokus pada **fundamental visual, proporsi rig, material, lighting, dan alur produksi** — bebas dari nama karakter atau IP tetap. Setiap episode bisa memakai cast, nama karakter, mode MC/non-MC, dan latar yang berbeda, serta mendukung **pembagian episode menjadi beberapa part dengan konteks saling nyambung** (`continuity.json`).

## Alur Produksi

1. **Setup** — Install & konfigurasi Remotion + Three.js (`@remotion/three`, React Three Fiber).
2. **Konfirmasi Episode** — Tentukan cast/nama karakter (atau tanpa MC), latar per episode, dan rencana part (`continuity.json`).
3. **Naskah & SFX Openverse** — Susun ide/naskah + cue sheet detik SFX, lalu download SFX berlisensi `cc0`/`by` lewat Openverse API.
4. **Sketsa / Preview** — Opsi buat sketsa storyboard dulu atau langsung bangun scene 3D dan review di Remotion Studio.
5. **QA & Render MP4** — Render deterministik via `npx remotion render` dan simpan state akhir ke `continuity.json`.

## Instalasi via `npx`

Setelah repo ini di-publish ke GitHub:

```bash
npx skills add <username>/bloku-style
```

Atau install manual dengan `git clone`:

```bash
git clone https://github.com/<username>/bloku-style
```

Salin folder ini ke direktori skills agen yang kamu pakai (mis. `~/.claude/skills/bloku-style`, `~/.gemini/...`, atau langsung arahkan agen ke `SKILL.md`).

## Prasyarat

- **Node.js** 18+ (disarankan 20+)
- **FFmpeg** (untuk render MP4 di Remotion)
- Koneksi internet saat menjalankan `scripts/fetch_openverse_sfx.mjs` (Openverse API)

## Struktur Repo

```text
SKILL.md
LICENSE
README.md
references/
  01-setup.md
  02-world-and-style.md
  03-character-rig.md
  04-script-and-continuity.md
  05-sfx-openverse.md
  06-animation-and-camera.md
  07-storyboard-and-render.md
scripts/
  fetch_openverse_sfx.mjs
```

## Lisensi

[MIT](LICENSE)
