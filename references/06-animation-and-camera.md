# 06 · Target Animasi, Kamera Ortografik & Blocking

Panduan pergerakan karakter 30 fps, tata kamera ortografik, dan pola set/blocking agar shot BLOKU selalu terbaca rapi di layar ponsel (`9:16`).

## 1. Kamera Ortografik & Ruang Aman

- Gunakan kamera **Orthographic** dengan `eye`, `target`, dan `view` (tinggi frustum):
  - Rasio `a = width / height`
  - `left = -view * a / 2`, `right = view * a / 2`
  - `bottom = -view / 2`, `top = view / 2`
  - `near = 0.1`, `far = 100`
- Pembesaran frame dikendalikan oleh **`view`** (bukan menggeser jarak kamera).
- Untuk **landscape preview** contoh referensi:
  - Set eksterior lebar (pola *facade/halaman*): `eye = (2.75, 3.05, 8.0)`, `target = (-0.04, 1.25, -0.49)`, `view = 4.27`
  - Set interior sudut (pola *kamar 2-dinding*): `eye = (2.70, 3.12, 8.04)`, `target = (-0.32, 1.26, -0.42)`, `view = 3.89`
- Untuk **portrait `9:16` (1080×1920)**:
  - **Jangan** sekadar *center-crop* master landscape.
  - Blok ulang karakter secara **diagonal / kedalaman (Z)** agar kedua mata tetap terlihat dan siluet tidak bertumpuk.
  - Sisakan margin aman minimal **6%** di atas rambut/jambul dan di samping layar.
  - Pertahankan sumbu percakapan (*180° rule*) antar-cut: close-up tetap di sisi sumbu yang sama.

## 2. Dua Pola Set Modular (Acuan Koordinat)

Bisa diduplikasi atau dijadikan cetakan untuk set baru episode:

### Pola A — Eksterior Fasad (*Halaman / Lorong Depan*)
- Lantai: `18 × 15` di `y = 0`.
- Dinding belakang: `(11, 4.3, 0.27)` di `(0, 2.15, -2.7)` dengan plint bawah & lis.
- Pengulangan pintu (sebagai penanda ruang) dan jendela di bidang `-Z`, kanopi/genteng di `y = 3.27`.
- Pot foreground di tepi kiri/kanan (jangan menutup jalur aksi tengah) dan bangku kayu `y_seat = 0.58`.

### Pola B — Interior Sudut 2-Dinding (*Kamar / Ruang Kerja*)
- Lantai grid krem `12 × 12` di `y = 0`.
- Dinding belakang `(8, 3.63, 0.19)` di `(0, 1.815, -2.32)` + dinding samping kiri `(0.205, 3.63, 5.3)` di `(-3.73, 1.815, -0.06)`.
- Jika kamera akan melakukan *reverse shot*, wajib bangun dinding depan & kanan agar tepi set/void tidak pernah terlihat.
- Kasur/kursi duduk: hitung tinggi `root.y` dari `Hips.y` + pivot paha agar paha tidak melayang atau menembus matras keras (untuk permukaan kaku setara matras `y = 0.508`, kalibrasi awal `root.y ≈ 0.519` pada pose `sit` dengan `scale.y = 0.96`).

## 3. Target Animasi Deterministik (30 fps)

Semua gerak wajib dihitung dari `frame = useCurrentFrame()`. Gunakan `seed` / array tetap, **dilarang** `Math.random()` atau `useFrame()`.

| Gerak | Spesifikasi Awal (30 fps) |
| :--- | :--- |
| **Idle** | Bounce sinusoida amplitudo `0.015`, periode `60` frame, offset fase tetap per karakter |
| **Walk** | Pinggul `±30°`, lengan berlawanan kaki `±25°`, bounce hingga `0.05`. Kunci kaki stance sampai *toe-off* |
| **Run** | Pinggul `±55°`, tilt torso `12°` ke arah lari, bounce hingga `0.10`. Laju root mengikuti jarak kontak |
| **Sit (Duduk)** | Paha rotasi X `-90°` ke `+Z`. Selaraskan seat anchor & shadow kontak |
| **Lompat ceria** | Antisipasi `f0–5`, lepas `f6`, apex `f13–15` (tinggi root `0.32`), kontak `f22–24`, settle `f25–31` |
| **Kaget** | Alis naik `1–2` frame lebih dulu sebelum torso. Squash `0.85` → stretch `1.12` via `spring()` deterministik |
| **Kedip & Bicara** | Kedip `3` frame tiap `90–120` frame (offset tetap per karakter). Mouth swap maks tiap `4` frame (fallback jika tanpa fonem). Gaze mata maks `±14 px` |

## 4. Urutan Staging Per Shot

1. Tetapkan `setId`, `width`, `height`, `fps`, `durationInFrames`, arah tatapan, dan jalur aksi.
2. Letakkan root karakter `(x, y, z, yaw)` dengan kontak tepat di lantai/dudukan (`±0.005` unit).
3. Pisahkan **foreground**, **area aksi**, dan **background**. Uji di ukuran layar kecil agar pot/jendela tidak bertabrakan tepat di belakang kepala.
4. Tetapkan prop cerita (pemilik, grip, frame lepas jika berpindah tangan).
5. Periksa 4 frame kunci: **frame awal**, **apex gesture**, **frame kontak**, dan **frame terakhir**.
