# Meja Kerja Aulia

Portfolio berbentuk meja kerja dilihat dari atas. Isi tiap bagian **sudah ada di benda-bendanya**: di layar laptop, layar HP, halaman buku, dan kertas CV. Dari jauh isinya kecil dan buram. Klik bendanya, kamera akan zoom ke situ dan isinya jadi tajam dan bisa dipakai.

| Benda | Link | Isi |
|---|---|---|
| Konsol handheld | `#games` | 4 game: pilih cartridge di layar. D-pad dan tombol panah ganti game atau screenshot, tombol B kembali ke meja |
| HP (+ ring light) | `#content` | Profil TikTok, statistik, brand, UGC |
| Laptop | `#code` | Riwayat kerja dalam bentuk file + folder arsip proyek lama |
| Buku catatan | `#stories` | Cerita dan buku anak |
| Kertas CV | `#cv` | CV ringkas, Download PDF dan Print |
| Mug | — | Easter egg kecil |
| Kartu ID | — | Perkenalan, foto, tombol résumé dan email |

Link seperti `index.html#cv` langsung zoom ke CV, jadi bisa dikirim ke recruiter.

## Cara kerjanya

- **Kamera:** seluruh meja adalah satu lapisan besar. Saat zoom, meja digeser, diputar supaya bendanya tegak, lalu diperbesar. Benda lain di-blur supaya fokusnya jelas.
- **Isi tetap tajam:** isi layar disusun dalam ukuran aslinya saat zoom, lalu diperkecil ke dalam gambar. Saat di-zoom ukurannya kembali 1:1.
- **Rak di bawah layar:** muncul saat zoom. Dipakai untuk kembali ke meja atau pindah langsung ke benda lain; kamera akan bergeser ke sana.
- **Kembali ke meja:** Esc, klik meja yang buram, tombol back browser, atau tombol B di konsol.
- **Parallax:** di desktop, benda-benda sedikit bergeser mengikuti mouse. Benda yang lebih "tinggi" bergeser lebih jauh.
- **Di HP:** meja jadi satu kolom yang di-scroll.
  - Konsol dan laptop: kamera hanya membingkai layarnya dan memutar perangkat 90°, supaya layar lebar mengisi HP dan isinya tetap tegak.
  - Buku: dibuka satu halaman per layar, dengan tombol "Turn the page".

## Menjalankan

```bash
python3 -m http.server 5173
```

Jalankan dari folder ini, lalu buka http://localhost:5173. Tidak perlu build: push ke `master` dan GitHub Pages langsung menyajikannya di https://auliaguss.github.io. File `.nojekyll` membuat GitHub Pages menyajikan file apa adanya.

## Mengganti gambar dengan gambarmu

Semua gambar benda ada di `assets/objects/`. Untuk tiap benda:

1. Gambar bendanya **dilihat dari atas**, latar **transparan**, ekspor PNG sekitar 2× ukuran tampil.
2. **Bagian layar atau halaman dibiarkan polos.** Isi aslinya akan ditaruh di atasnya oleh kode.
3. Di `app.js`, bagian `DESK`, ubah tiga hal:
   - `img`: nama file gambarmu.
   - `ratio`: lebar dibagi tinggi gambarmu, misalnya `1200 / 1000`.
   - `screens`: posisi layar atau halaman di gambarmu, dalam persen. Misalnya layar mulai 9% dari kiri dan 5% dari atas, lebar 81%, tinggi 50%, jadi `{ x: 9, y: 5, w: 81, h: 50 }`. Kalau sudut layarnya bulat, tambahkan `radius`.
4. Konsol punya `buttons`: posisi D-pad dan tombol A/B di gambar. Sesuaikan kalau letaknya berubah.

Bayangan dibuat otomatis lewat CSS, jadi jangan gambar bayangan.

| File sekarang | Benda | Area isi (dalam file SVG) |
|---|---|---|
| `console.svg` | Konsol handheld | layar |
| `phone.svg` | HP | layar |
| `laptop.svg` | Laptop | layar |
| `notebook.svg` | Buku terbuka | 2 halaman |
| `resume.svg` | Kertas CV | kertas |
| `ringlight.svg`, `mug.svg`, `pencils.svg` | Dekorasi | — |

Tiap file SVG punya komentar di baris kedua yang menyebutkan posisi area isinya.

### Foto di kartu ID

Ganti `assets/id-photo.svg` dengan fotomu, idealnya potret dengan rasio sekitar 5:6, lalu ubah `src` di `index.html` (`class="id-photo"`).

### Mengatur posisi

Tiap benda di `DESK` punya:
- `x`, `y`, `w`: posisi dan lebar dalam persen meja (meja rasionya 16:10)
- `r`: rotasi dalam derajat (kamera otomatis meluruskannya saat zoom)
- `label`, `sub`: tulisan pensil di mat; `lx`, `ly` untuk menggesernya
- `mobile`: urutan dan ukuran di HP
- `phoneFit` dan `phoneTurn`: cara kamera membingkai benda di HP

## Mengganti isi

Semua teks ada di `CONTENT` dalam `app.js`. Tampilan tiap layar ada di `SCREENS`.
- `games`: judul, pitch, deskripsi, peran, dan screenshot (`assets/shots/`). Isi `link` Rantang Maze dengan URL itch.io.
- `content.feed`: thumbnail video TikTok, contoh `{ thumb: "assets/feed/1.jpg", url: "https://www.tiktok.com/..." }`.
- `work` dan `archive`: riwayat kerja dan proyek lama.

`assets/AuliaAgustina_Resume.pdf` adalah file yang diunduh lewat tombol "Download PDF".

## Warna dan huruf

Token warna ada di bagian atas `styles.css` (`--mat`, `--paper`, `--ink`, `--sun`, `--bubble`, `--sky`, `--mint`). Huruf: Bricolage Grotesque untuk teks, Gaegu untuk tulisan tangan.
