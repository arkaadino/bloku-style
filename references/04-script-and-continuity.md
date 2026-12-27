# 04 · Gate Konfirmasi Episode, Naskah & Kontinuitas Multi-Part

Skill ini **tidak** memaksa satu cast, satu MC, atau satu latar tetap. Setiap episode dimulai dengan konfirmasi singkat agar cerita tetap segar namun visual tetap 100% konsisten BLOKU.

## 1. Gate Konfirmasi (Wajib Sebelum Naskah / Build)

Jika user belum menyebutkannya, **berhenti dan tanya dengan ringkas**:

1. **Cast & MC:**
   - Apakah episode ini punya **MC utama** atau **ensemble / tanpa MC**?
   - Berapa karakter yang tampil, siapa **nama** masing-masing, dan archetype siluet apa yang dipakai (`tuft`, `spiky`, `parted_glasses`, `cap_back`, `curly_cubes`, `hijab_brooch`, atau kustom)?
   - Warna kostum & prop khas masing-masing (opsional; kalau kosong, usulkan palet kontras dari bible dunia).
2. **Latar / Set Episode:**
   - Episode ini berlatar di mana? (mis. preset *halaman-depan*, *kamar-dalam*, atau set baru seperti *kafe*, *kelas*, *halte*, *ruang-tamu*).
3. **Format & Pembagian Part:**
   - Dibuat **1 video utuh** atau dipecah jadi **beberapa part** (Part 1, 2, 3...)?
   - Target durasi per part (default: `60–90 detik`, `9:16 @ 30fps`) dan ada/tidaknya subtitle/VO.
4. **Mode Preview:**
   - Mau dibuat **sketsa storyboard dulu** atau **langsung bangun video preview di Remotion Studio**?

> **Saat user meminta "lanjut Part N":** Lewati Gate Konfirmasi cast/latar dasar; langsung baca `episodes/<ep>/continuity.json` dan konfirmasi hanya jika ada karakter/set *baru* yang muncul di Part N.

## 2. File Kontinuitas Antar-Part (`episodes/<ep>/continuity.json`)

Setiap episode memiliki 1 file JSON untuk menjaga konteks antar-part tetap nyambung:

```json
{
  "episodeId": "ep01",
  "title": "Judul Episode",
  "hasMainCharacter": true,
  "aspectRatio": "9:16",
  "fps": 30,
  "setting": {
    "primarySetId": "halaman-depan",
    "secondarySetIds": [],
    "paletteNotes": "Dinding krem hangat, ubin terakota, kusen sage"
  },
  "characters": [
    {
      "id": "char_a",
      "name": "Nama Karakter A",
      "role": "mc",
      "archetype": "tuft",
      "bodyScale": [1, 1, 1],
      "skin": "#F2B27A",
      "hair": "#241C1A",
      "topColor": "#1E3A5F",
      "bottomColor": "#1E293B",
      "shoeColor": "#E8E6DF",
      "defaultProp": "phone"
    }
  ],
  "parts": [
    {
      "part": 1,
      "durationSeconds": 60,
      "summary": "Ringkasan kejadian singkat di Part 1.",
      "endingState": {
        "setId": "halaman-depan",
        "characters": {
          "char_a": { "position": [0, 0, 0.8], "yaw": 0.15, "expression": "shock", "holding": "phone" }
        },
        "unresolvedHook": "Pintu di belakang tiba-tiba terbuka."
      }
    }
  ]
}
```

**Aturan sinkronisasi:**
- Sebelum menulis naskah **Part N**, baca `endingState` dari **Part N-1**.
- Mulai **Part N** dari lokasi, posisi karakter, prop terakhir yang dipegang, dan *unresolvedHook* yang nyambung.
- Setelah **Part N** disetujui/dirender, selalu perbarui array `parts` dengan `summary` dan `endingState` terbaru.

## 3. Format Naskah & Shot Breakdown

Simpan di `episodes/<ep>/script.md`:

```markdown
# <Judul Episode> — Part <N>
Durasi target: <X> detik (<X*30> frame) · Rasio: 9:16 · Set: <setId>

| Shot | Waktu (detik) | Frame | Kamera | Aksi / Ekspresi / Dialog | Cue SFX |
| :--- | :--- | :--- | :--- | :--- | :--- |
| S01 | 0.0 – 3.0 | 0–89 | Wide | Hook pembuka... | `door_creak` @ 0.4s |
| S02 | 3.0 – 6.5 | 90–194 | Medium | Reaksi karakter... | `whoosh_fast` @ 3.0s |
```

- **3 detik pertama** wajib punya hook visual/konflik yang langsung terbaca tanpa perlu banyak teks.
- Jika episode memakai voice-over (VO), tulis blok teks polos siap copy ke TTS, lalu petakan ulang frame shot setelah audio VO diterima (atau estimasi `~2.2–2.6 kata/detik` untuk draf awal).
