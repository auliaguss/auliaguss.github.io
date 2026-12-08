# Meja Kerja Aulia

Portfolio berbentuk meja kerja putih dilihat dari atas. Klik sebuah benda dan kamera zoom ke situ: bendanya jadi **header** di bagian atas layar, dan di bawahnya selembar **kertas putih** naik berisi detail tiap pengalaman, ditulis seperti case study (peran, tim, tools, tantangan, apa yang dikerjakan, apa yang dipelajari, gambar).

| Benda | Link | Header (layar benda) | Kertas di bawahnya |
|---|---|---|---|
| Konsol handheld | `#games` | Slideshow screenshot semua game, ganti sendiri tiap beberapa detik. Semua tombol cuma ganti screenshot, halamannya tidak ikut scroll: D-pad atas/kiri dan B mundur, bawah/kanan dan A maju. Setelah dibuka ada catatan tangan "press the buttons" dengan panah ke Joy-Con kanan, hilang begitu tombolnya dipencet. Klik layarnya lompat ke case study game yang sedang tampil | 4 case study game |
| HP | `#content` | Screenshot profil TikTok personal; setelah dibuka, klik layarnya membuka TikTok di tab baru | Angka dari analytics TikTok + 2 screenshot, brand, UGC (@liaa.memo) |
| Laptop | `#code` | Jendela editor; klik nama file untuk lompat ke proyeknya. Setelah dibuka ada catatan "click a file to jump to its project" dengan panah ke daftar file, hilang begitu satu file diklik | Apple Developer Academy, Big Ads (Buddy), Jala Translate, Webhade, side project (Rev! It, SEPIA), arsip |
| Buku terbuka | `#books` | Satu cover buku di tiap halaman | Paragraf singkat + 2 cover buku yang terbit |
| Tumpukan polaroid | `#hobbies` | Tumpukan polaroid, satu per hobi, dengan foto berbeda. Setelah dibuka, geser polaroid paling atas ke samping (atau klik, Enter, panah kanan) dan ia masuk lagi ke bawah tumpukan; panah kiri mengembalikan yang terakhir | Semua foto hobi, masing-masing dalam frame polaroid yang digambar |
| Kopi | — | Di-drag, cangkirnya miring ke arah gerakan. Dilepas, cangkirnya miring ke bawah layar (sedikit condong ke arah gerakan terakhir) dan kopinya jatuh tepat di bawah cangkir, ke benda di bawahnya. Bendanya dipilih dari beberapa titik di bawah cangkir, bukan cuma satu, jadi cangkir yang setengahnya di atas laptop tetap bikin laptop rusak: laptop dan konsol layarnya jadi rusak (glitch), layar HP kecipratan kopi yang menetes (tahan air), buku/polaroid/kartu ID kena noda, meja kosong jadi genangan. Semua tumpahan pakai tekstur `coffee.webp`. Klik gelas kosong untuk isi ulang. Semua bekas tumpahan hilang saat halaman di-refresh. Ada suara tumpah. Laptop dan konsol rusaknya menyusul sekitar 0,65 detik setelah kopinya jatuh, karena logikanya kopi tumpah dulu baru rusak. Saat itu juga ada suara glitch (pertama kali rusak saja). Setiap kejadian, benda yang kena "ngomong" lewat balon kata di dekatnya, misalnya konsol bilang "Game over. For me." dan laptop "Bzzt. I did not like that."; tumpah di meja kosong, cangkirnya yang ngaku | | |
| Pensil | — | Satu pensil, dua ujung. Pegang ujung runcingnya untuk mencoret di mana saja di halaman; pegang ujung penghapusnya untuk menghapus coretan. Coretannya ada di atas benda kertas (buku, polaroid, kartu ID), tapi di bawah laptop, HP, konsol, kopi, dan pensil. Ujung yang ditunjuk mouse sedikit terangkat. Saat mencoret ada suara gesekan pensil, saat menghapus ada suara penghapus. Suaranya sangat pendek (0,1 detik) dan terus diulang selama pensil masih digerakkan, makin keras makin cepat. Begitu pensil berhenti bergerak, suaranya langsung berhenti walaupun pensil masih dipegang. Saat dilepas, pensil tergeletak lagi di tempat itu. Kopi dan pensil hanya ada di desktop | |
| Kartu ID | `#card` | Gambar kartu (`idcard.webp`) yang melebar menyesuaikan isinya: nama, peran, satu kalimat perkenalan, dan gambar wajah (`id-photo.webp`). Di bawahnya kontak jadi aksi utama: ikon Instagram, TikTok, dan email berisi tinta penuh, dengan catatan tangan "say hi" yang menunjuk ke situ. Link "Résumé" (mengunduh `assets/AuliaAgustina_Resume.pdf`) sengaja kecil di sebelahnya. Di desktop, klik kartunya dan kamera zoom ke kartu, dengan indikator kiri ("About me" ditandai). Tidak ada kertas. Link di kartu tetap bisa diklik. Klik meja di sekitarnya atau tekan Esc untuk kembali. Di HP kartunya sudah selebar layar, jadi tidak bisa di-zoom | |
| Contact me | — | Stiker kuning di pojok kanan bawah, selalu ada. Saat sesuatu dibuka, pindah ke pojok kiri bawah di bawah indikator kiri, supaya tidak menutupi kertas (di layar sedang tinggal ikon amplop, di HP disembunyikan karena ada bar bagian). Diklik, muncul kartu kontak (`<dialog>`) dan seluruh halaman di belakangnya digelapkan: Email (dengan tombol Copy), Instagram, TikTok, dan link "Download résumé (PDF)". Tutup dengan Esc, tombol ×, atau klik area gelap | |

**Scroll saja (desktop):** buat yang malas klik.
- Scroll ke bawah di meja, dan kamera zoom satu per satu: kartu ID → laptop (Code) → konsol (Games) → ponsel (Content) → buku → polaroid (Hobbies). Setelah hobbies, kamera kembali ke meja.
- Urutannya diatur `TOUR` di `app.js`: kartu ID dulu, lalu `ORDER`. `TOUR` juga urutan indikator kiri, dan `ORDER` urutan "Next up".
- Kartu ID tidak punya kertas, jadi scroll sedikit saja sudah pindah. Di bagian lain, kamera pindah kalau kamu terus scroll di akhir kertas. Di atas kertas, terus scroll ke atas untuk kembali satu bagian. Di bawah kertas ada tulisan "keep scrolling for …" yang stabilonya terisi selama kamu terus scroll. Supaya trackpad yang dilempar kencang tidak melompati halaman, dorongannya baru dihitung setelah scroll yang membawamu ke ujung halaman berhenti dulu. Jaraknya diatur `PULL` di `app.js`. Di HP fitur ini mati, karena di sana meja memang di-scroll biasa.

Link seperti `index.html#games` langsung membuka bagian itu. Link lama `#stories` otomatis dibuka sebagai `#books`.

## Cara kerjanya

- **Kamera:** seluruh meja adalah satu lapisan besar. Saat dibuka, meja digeser, diputar supaya bendanya tegak, lalu diperbesar sampai bendanya mengisi area header. Benda lain di-blur dan dipudarkan.
- **Header:** `head` di `DESK` menentukan bagian gambar yang dibingkai header (misalnya laptop hanya bagian layarnya; sisanya terselip di bawah kertas). `mhead` sama, khusus HP.
- **Gambar selalu di atas:** layar di gambar benda (HP, laptop, konsol, lubang foto polaroid) dilubangi jadi transparan, dan isinya ditaruh di belakang gambar, sedikit masuk ke bawah garis krayonnya. Jadi yang paling atas selalu gambarnya. Halaman buku bukan lubang: sampul bukunya ada di belakang dan kertasnya ditumpuk di atas dengan `mix-blend-mode: multiply`, jadi sampulnya terlihat tercetak di halaman. Bayangan benda dibuat dari seluruh `.art` (gambar dan layarnya), supaya lubang layar tidak melempar bayangan ke isinya.
- **Isi layar tetap tajam:** isi layar disusun dalam ukuran aslinya saat jadi header, lalu diperkecil ke dalam gambar.
- **Meja memenuhi layar (desktop):** meja (16:10) dibuat menutupi seluruh jendela, jadi benda-benda tampil besar seperti di-zoom. Di jendela yang lebih lebar atau lebih tinggi dari 16:10, sedikit pinggirannya terpotong, maksimal sepersepuluh lebih besar dari ukuran pas (`--fit` di `.mat`). Halaman meja tidak bisa di-scroll, jadi scroll langsung menjalankan tur. Yang memotong itu jendelanya (`overflow: hidden` di `html`), bukan `.desk`. Kalau `.desk` yang memotong, catatan yang keluar dari pinggir meja (misalnya "drag the top one away" di samping polaroid) ikut terpotong setelah kamera zoom. Taruh benda sekitar 5% dari pinggir meja supaya tidak ikut terpotong.
- **Kertas:** naik dari bawah setelah kamera zoom, bisa di-scroll sampai menutupi header. Di akhir kertas, "Back to the desk" di kiri dan "Next up" ke bagian berikutnya di kanan (di HP "Next up" di atas).
  - **Pindah bagian atau kembali ke meja:** kertas lama memudar di tempatnya dulu (`hidePaper()`), baru kertas baru naik. Ini karena kertas yang sudah di-scroll jauh tetap menutupi layar walaupun diturunkan.
  - **Gambar:** semua gambar di kertas langsung dimuat begitu bagiannya dibuka (tidak `loading="lazy"`), jadi waktu di-scroll cepat tidak ada gambar yang belum muncul.
- **Indikator kiri:** daftar semua bagian dengan gambar bendanya, diawali "About me" (kartu ID, disembunyikan di HP). Bagian yang sedang dibuka ditandai stabilo kuning, dan di bawahnya ada daftar isi kertas (game, proyek, dsb.) yang ikut menyala saat kamu scroll. Klik untuk pindah bagian atau lompat ke proyek. Di layar sedang hanya gambar, di HP jadi bar di bawah.
- **Kembali ke meja:** Esc, tombol "Back to desk", klik meja yang buram, atau tombol back browser.
- **Catatan panah:** catatan tangan di samping benda yang dibuka. Di Hobbies dan konsol letaknya di luar gambar, di laptop di dalam layarnya. Konsol memakai `hint` di `DESK` (teks dan posisinya dalam persen gambar). Ukurannya dikali `--k` (1 dibagi zoom kamera), jadi setelah di-zoom besarnya sama dengan catatan lain.
- **Balon kata:** `say(benda, "teks")` di `app.js` memunculkan balon di atas benda itu (atau di bawahnya kalau bendanya mepet atas layar), ekornya menunjuk ke benda. Hilang sendiri setelah 2,6 detik. Kalimatnya ditulis seolah bendanya yang ngomong.
- **Lapisan coretan:** kanvas coretan ada di dalam `.stage` dengan `z-index: 3`. Benda dengan `z` 2 (buku, polaroid, kartu ID) ada di bawah coretan; yang lebih tinggi ada di atasnya.
- **Kartu ID dan buku:** huruf di kartu ID punya ukuran minimum dalam piksel, jadi di layar kecil kartunya bisa lebih tinggi. `fitDesk()` menurunkan buku di bawahnya secukupnya supaya tidak menempel.
- **Di HP:** meja jadi satu kolom yang di-scroll; header memakai 42% tinggi layar. `.desk` memakai `overflow-x: clip`, karena saat benda-benda mendarat ukurannya sedikit lebih besar dan melewati pinggir layar, dan HP lalu membuat seluruh halaman lebih lebar dari layar (stiker Contact me jadi terpotong).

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
- Kontak ada di dua tempat di `index.html`: ikon di kartu ID (`class="id-links"`) dan kartu kontak (`<dialog id="contact">`). Kalau ganti akun atau email, ganti di keduanya.
- `hobbies`: foto dan caption polaroid, urutannya sama dengan urutan tumpukan (yang pertama paling atas). Letak tiap polaroid di tumpukan diatur `POSES` di `app.js` (geser x dan y dalam persen polaroid, lalu derajat putaran); satu polaroid dibuat oleh `polaroid()`, dipakai di tumpukan dan di kertas. Fotonya diambil dari Instagram: editan Photoshop dan digital drawing dari post, sisanya dari highlight (Drawing, Baking, Violin, Guitar, 🎹🎼). Semuanya dipotong 4:5 ke `assets/hobbies/*.webp` tanpa teks story-nya. Caption ditulis sebagai snapshot: cukup menjelaskan foto itu, tanpa tahun. Caption di polaroid header cuma muat sekitar 23 huruf, jadi buat yang pendek.
- Halaman kertas tiap bagian disusun di `PAGES`, tampilan layar header di `SCREENS`.

**Perlu dicek:** bagian "The challenge" di keempat game adalah draf yang aku tulis dari deskripsi game-nya (README dan resume), bukan dari kata-katamu sendiri. Bagian "What I did" diambil dari resume, dan "What I learned" untuk Big Ads, Jala, Rev! It, dan SEPIA diambil dari PDF portfolio.

`assets/AuliaAgustina_Resume.pdf` adalah file yang diunduh lewat link "Résumé" di kartu ID dan "Download résumé (PDF)" di kartu kontak. Untuk memperbarui résumé, timpa file ini dengan nama yang sama.

## Mengganti gambar benda

Semua gambar benda ada di `assets/objects/`. Untuk tiap benda:

1. Gambar bendanya **dilihat dari atas**, latar **transparan** (atau putih polos lalu dipotong), sekitar 2× ukuran tampil.
2. **Bagian layar dibiarkan polos (putih).** Lalu layarnya dilubangi jadi transparan (di gambar sekarang sudah); isinya ditaruh di belakang gambar oleh kode. Kalau mengganti gambar dan nama filenya sama, naikkan `?v=` di `img`-nya supaya browser tidak memakai salinan lama.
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
| `pencil.webp` | Pencil.PNG (diputar, penghapus di kiri) | Pensil | `tip`: ujung yang menggambar, `tail`: ujung penghapus |
| `idcard.webp`, `idcard-hole.webp` | IdCard.PNG | Kartu ID | lihat di bawah |

### Suara

Suara ada di `assets/sounds/`:

| File | Dari `New assets/` | Kapan |
|---|---|---|
| `spill.mp3` | Spill.wav | Kopi tumpah, di mana saja |
| `glitch.mp3` | Glitch.wav | Laptop atau konsol rusak untuk pertama kali |
| `pencil.wav` | PenStratch.wav (cuma bagian 0,10–0,24 detik yang paling keras) | Mencoret dengan pensil |
| `eraser.wav` | Eraser.wav (cuma satu gosokan, 0,06–0,16 detik) | Menghapus dengan ujung penghapus pensil |
| `slide.mp3` | PaperPolaroidSlide.wav | Polaroid di tumpukan Hobbies pindah: dilempar, diklik, Enter, atau panah kiri/kanan |
| `click.mp3` | ClickButton.wav | Tombol konsol ditekan (D-pad, A, B), juga panah kiri/kanan di Games yang ikut menekan D-pad di layar |

- **Format:** WAV aslinya (96 kHz, 24-bit) dijadikan MP3 mono 96 kbps, puncaknya disamakan ke sekitar -3 dB.
- **Pensil dan penghapus pakai WAV, bukan MP3.** MP3 menambah sedikit jeda hening di awal dan akhir, padahal suaranya cuma 0,1 detik dan diulang terus.
- **Ukuran:** semuanya cuma 61 KB.
- **Volume:** diatur di `app.js`, di tiap panggilan `play()`.
- **Kapan bunyi:** browser baru boleh bunyi setelah pengunjung klik atau tekan tombol, jadi pemutarnya baru dinyalakan saat itu (`startAudio()`).

Untuk mengganti suara, konversi lalu timpa file yang sama:

```bash
ffmpeg -i "New assets/Spill.wav" -ac 1 -ar 44100 -b:a 96k assets/sounds/spill.mp3
```

### Kartu ID dan fotonya

Kartu ID bukan satu gambar utuh yang di-stretch. Pakai `border-image` di `.idcard::before`: sudut, garis krayon, dan band atasnya tetap ukurannya, cuma bagian tengahnya yang melebar mengikuti isi kartu. Potongannya (dalam piksel `idcard.webp`): 96 dari atas (band), 30 kanan, 36 bawah, 36 kiri. `--u` di `.idcard` mengatur skala gambarnya (satu piksel gambar). Lubang di band dipisah jadi `idcard-hole.webp` supaya tidak ikut melebar; di `idcard.webp` lubangnya sudah ditutup warna band. Band-nya aslinya ungu di IdCard.PNG; di `idcard.webp` dan `idcard-hole.webp` warnanya sudah diganti jadi biru tinta (`--ink`, sama dengan ikon kontak di kartu) dengan tekstur krayonnya tetap.

Gambar wajah di kartu ada di `assets/id-photo.webp` (latar transparan, 360 × 448). Versi sekarang yang pakai pipi merah, bukan Char.PNG di `New assets/`. Untuk menggantinya, timpa file itu lalu naikkan `?v=` di `index.html`, supaya browser tidak memakai yang lama. Latar biru mudanya dari CSS (`.id-photo`).

Semua aset dari `New assets/` dipotong rapat dan bintik krayon yang lepas dari gambar dibuang sebelum disimpan.

### Mengatur posisi

Susunan meja di desktop mengikuti urutan penting:
- **Laptop** di tengah dan paling besar; ini pusat perhatian.
- **Kartu ID** di kiri atas, karena dibaca pertama untuk tahu siapa aku. Posisi dan lebarnya ada di `.idcard` di `styles.css`. Lebarnya 27%, lebih kecil dari laptop, dan isinya cuma nama, peran, satu kalimat, dan kontak. Kalau lebarnya diubah, ubah juga `--u` dan ukuran `cqw` di dalamnya dengan perbandingan yang sama.
- **Konsol** di kanan atas.
- Ponsel dan polaroid lebih kecil, di bawah konsol.
- Buku di kiri bawah. `fitDesk()` menurunkannya kalau kartu ID lebih tinggi, misalnya di layar 1024.
- Kopi dan pensil cuma pemanis di bawah.

Di HP susunannya beda, diatur oleh `mobile`: kartu ID, laptop, konsol, buku, lalu HP dan polaroid berdampingan.

Tiap benda di `DESK` punya:
- `x`, `y`, `w`: posisi dan lebar dalam persen meja (meja rasionya 16:10). Sisakan sekitar 5% dari pinggir, karena pinggiran meja bisa terpotong.
- `z`: urutan tumpukan. Benda kertas yang bisa dicoret pensil `z: 2`, sisanya di atas 3
- `r`: rotasi dalam derajat (kamera otomatis meluruskannya)
- `head`, `mhead`: bagian gambar yang jadi header (pecahan 0–1)
- `label`, `sub`: tulisan pensil di meja; `lx`, `ly` untuk menggesernya
- `mobile`: urutan dan ukuran di HP
- `inset` (laptop): seberapa jauh sisi miring layar masuk di bagian bawah, kiri dan kanan, supaya teks tidak terpotong

## Warna dan huruf

Token warna ada di bagian atas `styles.css`: `--desk` (meja), `--paper` (kertas), `--ink` (tinta indigo), `--ink-soft`, `--rule` (garis tipis), `--mark` (stabilo kuning untuk penanda posisi). Huruf: Bricolage Grotesque untuk teks, Gaegu untuk catatan tulisan tangan di pinggir kertas dan label pensil.
