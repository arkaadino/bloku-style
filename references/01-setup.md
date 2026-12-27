# 01 · Setup Proyek Remotion + Three.js

Panduan inisialisasi dan verifikasi lingkungan sebelum membangun episode BLOKU Style.

## 1. Cek Prasyarat

Periksa ketersediaan Node.js dan FFmpeg di terminal:

```bash
node -v
npm -v
ffmpeg -version
```

> **Windows PowerShell:** Jika `npm` atau `npx` gagal karena `.ps1` diblokir ExecutionPolicy, selalu gunakan `npm.cmd` dan `npx.cmd`.

## 2. Inisialisasi Proyek (Jika Belum Ada)

Buat proyek Remotion baru atau gunakan folder proyek yang sudah tersedia:

```bash
npx create-video@latest my-video
cd my-video
```

Install dependensi Three.js & React Three Fiber untuk Remotion:

```bash
npm install @remotion/three three @react-three/fiber @types/three
```

*(Opsional)* `@react-three/drei` bila dibutuhkan helper kamera/geometri tambahan, namun geometri utama BLOKU cukup memakai `three` dan `RoundedBoxGeometry` dari `three/examples/jsm/geometries/RoundedBoxGeometry.js`.

## 3. Struktur Folder Proyek yang Disarankan

```text
my-video/
├── episodes/
│   └── ep01/
│       ├── continuity.json     # State cast, MC, latar, dan sambungan antar-part
│       ├── sfx-plan.json       # Cue sheet detik/frame SFX + metadata lisensi Openverse
│       └── script.md           # Naskah dan pembagian shot
├── public/
│   ├── audio/                  # File voice-over (VO) / musik latar (BGM)
│   └── sfx/                    # File SFX hasil download dari Openverse
├── src/
│   ├── Root.tsx                # Registrasi komposisi Remotion
│   ├── bloku/
│   │   ├── materials.ts        # Toon ramp DataTexture, cache material & CanvasTexture
│   │   ├── geometry.ts         # Cache RoundedBoxGeometry & helper box()
│   │   ├── CharacterRig.tsx    # Rig karakter BLOKU (tanpa jari/jempol)
│   │   ├── faceCanvas.ts       # Generator ekspresi Canvas2D 512x458 transparan
│   │   └── Sets.tsx            # Modul set/latar episode
│   └── scenes/
│       └── Ep01Part1.tsx       # Komposisi video per episode/part
└── package.json
```

## 4. Standar Output Video

| Parameter | Nilai Default (Vertical Shorts) |
| :--- | :--- |
| Resolusi | `1080 × 1920` (Portrait `9:16`) |
| Frame Rate | `30 fps` |
| Durasi Ideal per Part | `45 – 120 detik` (`1350 – 3600 frames`) |

*Jika user meminta rasio lain (mis. `16:9` / `1920 × 1080`), sesuaikan aspect ratio kamera ortografik dan framing ulang posisi karakter.*
