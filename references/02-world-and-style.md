# 02 · Fundamental Dunia, Material, Pencahayaan & Grafis 2D

Kanon visual dunia bergaya **BLOKU**: hangat, matte, sederhana, dan berbasis bidang kuboid dengan bevel tipis.

## 1. Shape Language & Palet Baku

Susun lingkungan dari bidang plester lebar, rangka kayu, lantai ubin, pintu panel, pot terakota, dan daun blok pipih. Gunakan massa utama **kuboid**, bevel tipis, dan jumlah bidang rendah. Benda bundar (mis. pot, gelas) memakai silinder **8 sisi**. Daun berupa bidang balok pipih, bukan lembaran fotorealistis. Jangan menambahkan noise detail sekecil detail mata karakter.

Semua warna berikut adalah **input sRGB** (sebelum pencahayaan):

| Peran | Nilai sRGB |
| :--- | :--- |
| Backdrop studio, turnaround, dan ekspresi | `#E9DCC4` |
| Plester luar / plint | `#F0D4AD`, `#A57866`, `#CDA484` |
| Ubin luar (A / B / nat) | `#C58469` / `#CF947B` / `#A27362` |
| Plester dalam (belakang / samping) | `#EADCC5` / `#E3CFB2` |
| Ubin dalam (A / B / nat) | `#D7BF9A` / `#D9C5A5` / `#AD9D85` |
| Kusen / panel pintu luar / panel dalam / inset | `#728E80` / `#95ACA0` / `#93A296` / `#68897C` |
| Jendela (bingkai / kaca / palang / ambang) | `#6A5448` / `#8FB3B5` / `#DFD2B0` / `#B48562` |
| Kayu (bangku / rangka kasur) & pot | `#9B644C`, `#835C46`, `#B76548` |
| Daun / vegetasi | `#548159`, `#7D9F56`, `#42714F` |
| Bedding (matras / kotak A / kotak B / nat / bantal) | `#F1E6CB` / `#6B8BAD` / `#D4DEDB` / `#9DB2BB` / `#E4E8D8` |

**Aturan kontras staging:**
- Gunakan bidang plester terang saat karakter memakai outfit gelap.
- Jika warna kepala/pakaian karakter mendekati warna dinding, geser blocking atau dressing latar.
- Untuk set baru di luar preset (mis. kelas, kantor, jalan raya, kafe), turunkan paletnya dari harmoni kayu, plester, sage, dan terakota hangat yang tenang agar karakter tetap menonjol.

## 2. Koordinat, Grid & Aturan Kontak

- Three.js **Y-up**. Lantai berjalan pada bidang **XZ**, level nominal `y = 0`.
- Karakter tanpa rotasi (`yaw = 0`) menghadap **`+Z`**. Kamera master berada di sisi `+Z` dan dinding belakang di `-Z`.
- Semua ukuran `(X, Y, Z)` memakai unit scene (bukan konversi meter).
- Snap tata letak besar ke **`.10`** unit dan anchor kecil ke **`.01`** unit.
- Helper `box(w, h, d)` menerima pusat lokal, **bukan** posisi dasar. Untuk objek di lantai tanpa kaki, set `centerY = height / 2`. Untuk objek di atas support, `centerY = supportY + height / 2`.
- Toleransi celah kontak rigid pada frame stance maksimal **`.005`** unit. Evaluasi titik kontak dunia setelah `updateMatrixWorld(true)` jika ada rotasi atau parent berskala.

### Modul Properti Referensi
- **Pintu:** rangka `1.11 × 2.67 × 0.20` (pusat Y `1.335`), panel `0.94 × 2.48 × 0.10` (pusat Y `1.24`). Untuk adegan karakter melewati pintu, wajib buat bukaan dinding sungguhan (jamb/lintel).
- **Jendela:** rangka `1.16 × 0.91 × 0.134`, kaca datar `1.03 × 0.78` (tanpa transmisi), ambang `1.27 × 0.082 × 0.23`.
- **Pot tanaman:** tinggi nominal `0.34` dengan dasar tepat di `y = 0`. Tanah dan daun jadi child grup pot.
- **Bangku:** dudukan `2.04 × 0.14 × 0.59` dengan tinggi permukaan duduk `y = 0.58`.

## 3. Material, Pencahayaan, Shading & Outline

| Komponen | Nilai Standar |
| :--- | :--- |
| Mesh utama | `MeshToonMaterial` + `DataTexture` gradient 3×1 `RedFormat`, byte **`[166, 217, 255]`**, `NearestFilter` (min & mag) |
| Geometri | `RoundedBoxGeometry(w, h, d, 2, r)` untuk radius > 0; `BoxGeometry` untuk `r = 0` |
| Renderer | Antialias aktif, `NoToneMapping`, `PCFShadowMap` (DPR preview maks `2`) |
| Fill Light | `HemisphereLight('#fff1d7', '#a3a9c5', 1.67)` |
| Key Light | `DirectionalLight('#fff0d7', 2.05)` di `(-4, 7, 6)`, target `(0, 0, 0)` |
| Shadow Map Set | `2048²`, frustum `L=-7, R=7, T=5, B=-6, near=0.1, far=21`, bias `-.00025`, normalBias `.022`, intensity `.55` |
| Shadow Kontak Karakter | Plane `1.37 × 0.91` di `y = 0.012` lokal root dengan tekstur radial `96²` (dibuat saat `root.y === 0`) |
| Wajah | `MeshBasicMaterial`, tekstur transparan, bebas bayangan; alis berupa mesh 3D |
| Outline | **Default TANPA outline.** Perbaiki keterbacaan lewat kontras warna & framing |

**Catatan bayangan:** Pilih caster/receiver eksplisit pada mesh set. Hindari bayangan keras memotong bidang wajah karakter.

## 4. CanvasTexture & Optimasi

- Gunakan `CanvasTexture` dengan `SRGBColorSpace` dan `anisotropy = 4`.
- Ukuran standar:
  - Kain pakaian: `256 × 256` per karakter/sisi (kancing, saku, kerah, motif garis/flanel digambar prosedural).
  - Wajah: `512 × 458` transparan per ekspresi.
  - Ubin lantai: `128 × 128` (4 kuadran `64²` pola A/B, kotak masuk 2 px ukuran `60²`), `RepeatWrapping`, `repeat = (w / 1.08, d / 1.08)`.
  - Shadow kontak: `96 × 96` radial lembut.
- Bangun pola dari koordinat/seed tetap — **jangan** pakai `Math.random()` atau redraw Canvas tiap frame.
- Cache material per warna, geometri per `[w, h, d, r]`, serta cache tekstur pakaian dan wajah.
- Untuk video panjang, bangun set **sekali** per komposisi dan evaluasi transform pose secara deterministik setiap frame. Gunakan `InstancedMesh` untuk deretan genteng/daun berulang.

## 5. Elemen 2D & Grafis

| Elemen | Aturan |
| :--- | :--- |
| Diegetik (wajah, kain, ubin, quilt) | Bagian dari dunia 3D, mengikuti kamera & oklusi normal. |
| Subtitle (jika dipakai) | Overlay Remotion di luar `<ThreeCanvas>`. Maks 2 baris, margin samping min `8%`, di atas safe area platform. Sans-serif tebal sedang, warna gading dengan alas gelap transparan bila perlu. |
| Title / Ending Card | Boleh sebagai kartu terpisah sesuai brief naskah. |
| Emote | Reaksi diegetik berupa blok/voxel kecil di atas kepala karakter (hindari menutupi rambut/alis). |
| Watermark / logo pihak ketiga | **Dilarang** di dalam dunia, sudut frame, baju, HP, atau prop. |

## 6. Do & Don't Dunia

- **DO:** Pertahankan tampilan *matte*, bevel sempit, dinding tenang, aksen warna terlokalisasi, dan ruang latar cadangan jika kamera bergerak.
- **DON'T:** Jangan memakai PBR mengilap, noise fotografis, *bloom* kuat, outline hitam tebal ala poster, atau meletakkan pusat mesh langsung di lantai sehingga setengah objek tenggelam.
