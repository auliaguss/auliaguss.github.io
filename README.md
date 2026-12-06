# Meja Kerja Aulia

Portfolio berbentuk meja kerja putih dilihat dari atas. Klik sebuah benda dan kamera zoom ke situ: bendanya jadi **header** di bagian atas layar, dan di bawahnya selembar **kertas putih** naik berisi detail tiap pengalaman, ditulis seperti case study (peran, tim, tools, tantangan, apa yang dikerjakan, apa yang dipelajari, gambar).

| Benda | Link | Header (layar benda) | Kertas di bawahnya |
|---|---|---|---|
| Konsol handheld | `#games` | Slideshow screenshot semua game, ganti sendiri tiap beberapa detik. Joy-Con kiri jadi D-pad untuk ganti screenshot, A atau klik layar lompat ke case study game yang sedang tampil, B kembali ke meja | 4 case study game |
| HP | `#content` | Screenshot profil TikTok personal; setelah dibuka, klik layarnya membuka TikTok di tab baru | Angka dari analytics TikTok + 2 screenshot, brand, UGC (@liaa.memo) |
| Laptop | `#code` | Jendela editor; klik nama file untuk lompat ke proyeknya | Apple Developer Academy, Big Ads (Buddy), Jala Translate, Webhade, side project (Rev! It, SEPIA), arsip |
| Buku terbuka | `#books` | Satu cover buku di tiap halaman | Paragraf singkat + 2 cover buku yang terbit |
| Polaroid | `#hobbies` | Foto hobi, klik untuk ganti | Semua foto hobi |
| Kopi | — | Di-drag, cangkirnya miring ke arah gerakan. Dilepas, kopinya tumpah ke benda di bawahnya: laptop dan konsol layarnya jadi rusak (glitch), HP cuma belepotan coklat (tahan air), buku/polaroid/kartu ID kena noda, meja kosong jadi genangan. Klik gelas kosong untuk isi ulang. Semua bekas tumpahan hilang saat halaman di-refresh | |
| Pensil dan penghapus | — | Drag pensil untuk mencoret meja; drag penghapus di atas coretan untuk menghapusnya. Kopi, pensil, dan penghapus hanya ada di desktop | |
| Kartu ID | — | Perkenalan, foto, ikon Instagram, TikTok, dan email, plus tombol "Download résumé" (mengunduh `assets/AuliaAgustina_Resume.pdf`) | |

Link seperti `index.html#games` langsung membuka bagian itu. Link lama `#stories` otomatis dibuka sebagai `#books`.

## Cara kerjanya

- **Kamera:** seluruh meja adalah satu lapisan besar. Saat dibuka, meja digeser, diputar supaya bendanya tegak, lalu diperbesar sampai bendanya mengisi area header. Benda lain di-blur dan dipudarkan.
- **Header:** `head` di `DESK` menentukan bagian gambar yang dibingkai header (misalnya laptop hanya bagian layarnya; sisanya terselip di bawah kertas). `mhead` sama, khusus HP.
- **Isi layar tetap tajam:** isi layar disusun dalam ukuran aslinya saat jadi header, lalu diperkecil ke dalam gambar.
- **Kertas:** naik dari bawah setelah kamera zoom, bisa di-scroll sampai menutupi header. Di akhir kertas ada "Next up" ke bagian berikutnya.
- **Indikator kiri:** daftar semua bagian dengan gambar bendanya. Bagian yang sedang dibuka ditandai stabilo kuning, dan di bawahnya ada daftar isi kertas (game, proyek, dsb.) yang ikut menyala saat kamu scroll. Klik untuk pindah bagian atau lompat ke proyek. Di layar sedang hanya gambar, di HP jadi bar di bawah.
- **Kembali ke meja:** Esc, tombol "Back to desk", klik meja yang buram, tombol back browser, atau tombol B di konsol.
- **Parallax:** di meja (desktop), benda-benda sedikit bergeser mengikuti mouse.
- **Kartu ID dan buku:** kartu ID ukurannya dalam piksel, jadi di layar kecil ia memakan lebih banyak tempat di meja. `fitDesk()` menurunkan buku di bawahnya secukupnya supaya tidak menempel.
- **Di HP:** meja jadi satu kolom yang di-scroll; header memakai 42% tinggi layar.

## Menjalankan

```bash
python3 -m http.server 5173
```

Jalankan dari folder ini, lalu buka http://localhost:5173. Tidak perlu build: push ke `master` dan GitHub Pages langsung menyajikannya di https://auliaguss.github.io. File `.nojekyll` membuat GitHub Pages menyajikan file apa adanya.

## Mengganti isi

Semua teks ada di `CONTENT` dalam `app.js`. Tiap proyek ditulis seperti case study; kalau sebuah field dihapus, bagiannya ikut hilang:

```js
{
  id: "nama-unik",            // dipakai untuk link di indikator kiri
  title: "Judul", pitch: "Satu kalimat (tulisan tangan)",
  meta: { "Role": "...", "Team": "...", "Built with": "..." },   // baris info di atas
  shots: [{ src: "assets/...", alt: "..." }],                     // gambar pertama besar, sisanya kecil
  about: "Paragraf pembuka",
  challenge: "The challenge",
  did: ["What I did", "..."],
  learned: ["What I learned", "..."],
  story: { title, text: [...], img, cap },   // opsional, seperti cerita Jala
  quote: { text, by },                        // opsional
  link: { href, text },                       // opsional, tombol keluar
}
```

- `games`: 4 game. Isi `link` Rantang Maze dengan URL itch.io.
- `work` dan `side`: pengalaman kerja dan side project. Screenshot-nya dipotong dari `AuliaAgustina_Portfolio_Academy2026.pdf` dan ada di `assets/work/`.
- `books`: dua buku yang terbit, cover-nya di `assets/books/`. Paragrafnya ada di `PAGES.books`.
- `content`: angka dan dua screenshot TikTok (`assets/content/`). Untuk memperbarui, ganti screenshot-nya dan angka di `numbers` (juga `numbersFrom` untuk periodenya). Link akun ada di bagian atas `CONTENT`: `tiktok` (personal), `ugcTiktok` (UGC), `instagram`.
- Ikon kontak di kartu ID ada di `index.html` (`class="id-links"`).
- `hobbies`: foto dan caption polaroid, urutannya sama dengan urutan di polaroid. Fotonya diambil dari Instagram: editan Photoshop dan digital drawing dari post, sisanya dari highlight (Drawing, Baking, Violin, Guitar, 🎹🎼). Semuanya dipotong 4:5 ke `assets/hobbies/*.webp` tanpa teks story-nya. Caption ditulis sebagai snapshot: cukup menjelaskan foto itu, tanpa tahun. Caption di polaroid header cuma muat sekitar 23 huruf, jadi buat yang pendek.
- Halaman kertas tiap bagian disusun di `PAGES`, tampilan layar header di `SCREENS`.

**Perlu dicek:** bagian "The challenge" di keempat game adalah draf yang aku tulis dari deskripsi game-nya (README dan resume), bukan dari kata-katamu sendiri. Bagian "What I did" diambil dari resume, dan "What I learned" untuk Big Ads, Jala, Rev! It, dan SEPIA diambil dari PDF portfolio.

`assets/AuliaAgustina_Resume.pdf` adalah file yang diunduh lewat tombol "Download résumé" di kartu ID. Untuk memperbarui résumé, timpa file ini dengan nama yang sama.

## Mengganti gambar benda

Semua gambar benda ada di `assets/objects/`. Untuk tiap benda:

1. Gambar bendanya **dilihat dari atas**, latar **transparan** (atau putih polos lalu dipotong), sekitar 2× ukuran tampil.
2. **Bagian layar atau halaman dibiarkan polos.** Isi aslinya ditaruh di atasnya oleh kode.
3. Di `app.js`, bagian `DESK`: `img` (nama file), `ratio` (lebar dibagi tinggi), dan `screens` (posisi layar dalam persen gambar; `radius` untuk sudut bulat, `clip` untuk layar miring).
4. Konsol punya `buttons`: posisi D-pad dan tombol A/B di gambar.

Bayangan dibuat otomatis lewat CSS, jadi jangan gambar bayangan.

| File sekarang | Dari gambar | Benda | Area isi |
|---|---|---|---|
| `console.webp` | Nintendo.jpg | Konsol | layar + posisi tombol |
| `phone.webp` | Phone.jpg | HP | layar |
| `laptop.webp` | Laptop.jpg | Laptop | layar (trapesium, dipotong dengan `clip`) |
| `book.webp` | Book.jpg | Buku terbuka | 2 halaman |
| `polaroid.webp` | Polaroid.jpg | Polaroid | lubang foto + strip caption |
| `mug-full.webp`, `mug-empty.webp`, `coffee.webp` | GlassOfCoffee, EmptyGlass, Coffee | Kopi | `liquid`: posisi cairan yang berputar |
| `pencil.svg`, `eraser.svg` | (gambar pensil lama) | Pensil, penghapus | `tip`: ujung pensil yang menggambar |

### Foto di kartu ID

Ganti `assets/id-photo.svg` dengan fotomu, idealnya potret dengan rasio sekitar 5:6, lalu ubah `src` di `index.html` (`class="id-photo"`).

### Mengatur posisi

Tiap benda di `DESK` punya:
- `x`, `y`, `w`: posisi dan lebar dalam persen meja (meja rasionya 16:10)
- `r`: rotasi dalam derajat (kamera otomatis meluruskannya)
- `head`, `mhead`: bagian gambar yang jadi header (pecahan 0–1)
- `label`, `sub`: tulisan pensil di meja; `lx`, `ly` untuk menggesernya
- `mobile`: urutan dan ukuran di HP
- `inset` (laptop): seberapa jauh sisi miring layar masuk di bagian bawah, kiri dan kanan, supaya teks tidak terpotong

## Warna dan huruf

Token warna ada di bagian atas `styles.css`: `--desk` (meja), `--paper` (kertas), `--ink` (tinta indigo), `--ink-soft`, `--rule` (garis tipis), `--mark` (stabilo kuning untuk penanda posisi). Huruf: Bricolage Grotesque untuk teks, Gaegu untuk catatan tulisan tangan di pinggir kertas dan label pensil.
