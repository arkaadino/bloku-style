# 03 · Kanon Karakter & Rig BLOKU

Spesifikasi fundamental anatomi, rig, wajah, ekspresi, dan metode membuat karakter **BLOKU** yang baru di Three.js / React Three Fiber. Semua archetype di bawah bersifat **generik** — nama, warna, dan kepribadian tiap karakter bebas ditentukan per proyek/episode.

## 1. Aturan Anatomi Utama

- **Kepala kuboid** berbidang datar dengan bevel tipis.
- **Tanpa hidung.** Ekspresi dibentuk oleh **mata pil tegak**, sorot persegi tunggal di kanan atas, dua pipi persegi panjang koral, **alis balok 3D**, dan mulut.
- **Satu penanda kepala yang tegas** (jambul, jigrak, topi terbalik, ikal kubus, kacamata, atau hijab + bros) agar siluet langsung terbaca dari depan, 45°, samping, dan belakang.
- **TANGAN BALOK TUNGGAL — TANPA JARI & TANPA JEMPOL.**  
  > *Penting:* Jika ada gambar referensi close-up yang memperlihatkan jari/jempol terpisah, **abaikan**. Standar BLOKU melarang jari terpisah dan pose jempol. Gestur dibuat dari sudut lengan, *tilt* kepala, alis, dan mulut.
- **Lengan & kaki = 1 segmen kaku** per anggota gerak (tidak ada siku/lutut tertekuk di model dasar).

## 2. Proporsi & Pivot Rig

Sumbu lokal: `+Y` atas, `+Z` arah wajah, `+X` kanan layar saat dilihat dari `(0, Y, +Z)`. Root tepat di kontak lantai di tengah antara kaki. Semua ukuran `(X, Y, Z)` dalam unit scene.

| Bagian | Dimensi | Posisi / Pivot | Bevel |
| :--- | :--- | :--- | ---: |
| **Torso** | `0.70 × 0.65 × 0.40` | Pusat root `(0, 0.825, 0)` | `0.04` |
| **Pangkal kaki (Hip L/R)** | — | `(±0.17, 0.50, 0)` dari Hips | — |
| **Kaki** | `0.30 × 0.49 × 0.32` | `(0, -0.245, 0)` dari Hip L/R | `0.03` |
| **Bahu (Shoulder L/R)** | — | `(±0.425, 0.270, 0)` dari Torso *(varian bahu turun: `Y=0.251`)* | — |
| **Lengan baju** | `0.237 × H × 0.255` | Lokal Y `+0.039 … -0.254` *(lengan panjang: sampai `-0.505`)* | `0.026` |
| **Lengan kulit terlihat** | `0.214 × 0.333 × 0.235` | Pusat lokal arm `(0, -0.411, 0)` (untuk lengan pendek) | `0.027` |
| **Tangan (balok tunggal)** | `0.20 × 0.16 × 0.22` | `(0, -0.548, 0)` dari bahu | `0.035` |
| **Leher** | `0.24 × 0.08 × 0.22` | Pusat root `(0, 1.170, 0)` | `0` |
| **Kepala** | `1.00 × 0.90 × 0.85` | Pusat root `(0, 1.65, 0)` | `0.06` |
| **Sepatu standar** | `0.32 × 0.14 × 0.42` | `(0, -0.43, 0.041)` dari Hip L/R | `0.027` |
| **Sol (opsional)** | `0.324 × 0.034 × 0.425` | `(0, -0.483, 0.041)` dari Hip L/R | `0.013` |

- Rasio tinggi kepala terhadap tinggi badan (sampai puncak kulit kepala): `0.90 / 2.10 ≈ 43%`.
- Variasi tubuh global yang diizinkan (agar tetap satu bahasa visual):
  - Lebar: `scale.x` sekitar `1.00 – 1.12`
  - Tinggi: `scale.y` sekitar `0.96 – 1.05`
- Arm roll netral: `±0.042 rad` (varian santai/hoodie: hingga `±0.16 rad`).

### Hierarki Node

```text
CharacterRoot (posisi dunia di lantai / permukaan duduk)
└─ BodyScale → Hips
   ├─ HipL/R → LegMesh + Shoe (+ Sole)
   └─ Torso (+ front/back fabric CanvasTexture panels)
      ├─ NeckMesh
      ├─ Head → FacePlane + BrowL/R + HairBlocks + HeadAccessory
      └─ ShoulderL/R → Sleeve + LowerArm + HandBlock → Grip → Prop
```

**Sambungan bahu & anti z-fighting:**
- Selongsong lengan baju masuk ke volume torso sekitar `0.043` sebelum bevel. Tutup bagian atas selongsong dengan material kain.
- Kulit lengan pendek mulai sedikit di bawah ujung selongsong dengan overlap lokal `~0.01`.
- Beri sedikit selisih depth antara belakang sepatu dan belakang celana agar bebas z-fighting.

## 3. Wajah Produksi & 7 State Ekspresi

- **Plane wajah:** `PlaneGeometry(0.94, 0.84)` pada `z = 0.428` lokal kepala, `CanvasTexture 512 × 458` transparan, `SRGBColorSpace`, `MeshBasicMaterial`, `alphaTest = 0.06`, `depthWrite = false`. Tidak menerima bayangan.
- **Alis balok 3D:** `0.218 × 0.055 × 0.050` di `(±0.185, 0.170, 0.450)` dengan bevel `0.007`.

| Elemen Wajah | Nilai Kanon |
| :--- | :--- |
| Mata normal | Pusat canvas `(158, 218)` dan `(354, 218)`, dimensi `61 × 89 px`, radius `24 px`, warna `#231C20` |
| Sorot mata | `16 × 16 px` persegi di kanan atas (`x = pusat + 0.08 * lebar`, `y = tepi atas + 10 px`), warna `#FFFAF1` |
| Pipi koral | Pusat X `102 / 410`, batas atas Y `285`, ukuran `60 × 27 px`, warna `#DF805E` |
| Mulut | Pusat nominal `(256, 333)`, skala dasar `1.24×` di X dan `1.20×` di Y |
| Kacamata (opsional) | Lebar luar `0.30`, tebal batang `0.035`, kedalaman `0.043`, pusat X `±0.18`, Y `0.017`, Z `0.464` |

| State | Mata | Alis 3D | Mulut |
| :--- | :--- | :--- | :--- |
| `normal` | Pil `61 × 89` | Y dasar | Senyum tipis |
| `happy` | Dua lengkung `^`, stroke `15 px` | `+0.020 Y` | `D` terbuka + aksen lidah koral |
| `cheerful` | Pil normal terbuka | `+0.017 Y` | `D` terbuka |
| `shock` | Pil `73 × 104` | `+0.032 Y` | `O` kotak membulat |
| `tired` | `61 × 47` + kantung pendek | Ujung luar turun `12°` | Garis miring |
| `flat` | Garis horizontal | `-0.020 Y` | Garis datar |
| `panic` | Pil `46 × 66` | Ujung dalam naik `18°` | Zigzag |

> **Uji poni & alis:** Poni terendah sebaiknya tidak turun di bawah `y = 0.240` agar alis tertinggi saat `shock` tetap memiliki pemisah visual.

## 4. Archetype Siluet Kepala (Template Generik)

Gunakan template geometri ini sebagai resep dasar saat merancang karakter baru (ganti warna kulit, rambut, pakaian, dan aksesori sesuai kebutuhan episode):

**Dasar rambut standar** *(bevel nominal `0.013`)*:
- Cap: `1.08 × 0.18 × 0.93 @ (0, 0.45, 0)`
- Belakang: `1.08 × 0.60 × 0.14 @ (0, 0.10, -0.43)`
- Sisi L/R: `0.12 × 0.45 × 0.70 @ (±0.50, 0.15, -0.08)`

| Archetype | Penanda Siluet | Detail Geometri Tambahan |
| :--- | :--- | :--- |
| **`tuft` (Jambul)** | 1 jambul kotak miring + poni asimetris | Poni `0.45×0.14×0.10 @ (-0.25, 0.31, 0.45)` & `0.25×0.10×0.10 @ (0.12, 0.33, 0.45)`; jambul `0.20³ @ (0.22, 0.60, 0.20)` rot Z `-18°` |
| **`spiky` (Jigrak)** | Blok jigrak asimetris di satu sisi | 5 kubus atas `0.18–0.22` + blok `0.31×0.17×0.22 @ (0.42, 0.65, 0.05)` rot Z `-0.36 rad` & `0.27×0.15×0.20 @ (0.52, 0.56, -0.07)` rot `+0.22 rad` |
| **`parted_glasses` (Belah + Kacamata)** | Poni belah rapi + kacamata kotak | Poni `0.49×0.10×0.13 @ (-0.225, 0.385, 0.432)` rot Z `-0.10` & `0.35×0.14×0.12 @ (0.21, 0.335, 0.447)` rot Z `+0.10` |
| **`cap_back` (Topi Terbalik)** | Mahkota topi + lidah di belakang | Mahkota `1.12×0.26×0.96 @ (0, 0.47, 0)`, lidah `0.60×0.06×0.28 @ (0, 0.36, -0.60)`, sisi rambut `0.16×0.45×0.30 @ (±0.49, 0.05, -0.255)` |
| **`curly_cubes` (Ikal Kubus)** | Tekstur kubus-kubus kecil + bahu turun | 12 kubus `0.20³` di slot tetap + poni `0.34×0.20×0.20 @ (-0.08, 0.402, 0.409)` rot Z `-0.27 rad` |
| **`hijab_brooch` (Hijab + Bros)** | Hijab blok membungkus kepala + bros 5 kubus | Bros di `(-0.43, 0.265, 0.477)`, 4 kelopak offset `±0.078` X/Y + 1 inti kuning |

## 5. Kostum & Attachment Properti

- Panel kain depan & belakang: `0.632 × 0.58` pada `z = ±0.201` lokal torso (`CanvasTexture 256²`). Panel belakang diputar `π` pada Y. Panel depan memakai `polygonOffsetFactor = -1`, `polygonOffsetUnits = -1`.
- Detail motif (kerah, saku, kancing, garis kotak, bunga) cukup di tekstur 2D. Bentuk yang mengubah siluet (hood, tas selempang, celemek, bros) dibuat sebagai mesh 3D.
- Pasang properti di node `Grip` di dalam `Hand`. Saat prop berpindah tangan/ditaruh, pindahkan parent sambil mempertahankan matriks transform dunia pada frame lepas.

### Contoh Anchor Prop (Relatif ke Pusat Tangan)
- Ponsel: `(0, -0.015, 0.108)`, ukuran `0.127 × 0.205 × 0.034`, roll `+0.10 rad`
- Gelas minuman (8 sisi): `(0, 0.017, 0.13)`, radius atas/bawah `0.092/0.067`, tinggi `0.174`
- Clipboard: `(0, 0.023, 0.13)`, papan `0.24 × 0.31 × 0.032`, roll `-0.17 rad`
- Gantungan kunci: `(0, -0.047, 0.13)`, torus radius `0.036`, tube `0.008`
- Buku: `(0, 0.044, 0.12)`, ukuran `0.21 × 0.26 × 0.066`

## 6. Do & Don't Karakter

- **DO:** Bedakan karakter lewat siluet penanda kepala + 1 warna kostum dominan; uji keterbacaan di tinggi frame `360 px`.
- **DON'T:** Kepala bulat, hidung, bulu mata fotorealistis, **jari terpisah / pose jempol**, posisi rambut acak per frame, atau menutupi bug sambungan bahu dengan memperbesar kepala.
