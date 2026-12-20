---
title: "Pencarian"
description: "Cari anime, manga, karakter, orang, dan studio."
---

Pencarian adalah inti sisi anime: kamu cari sebuah judul, lalu gali episode,
karakter, staf, entri terkait, dan thread diskusinya. Manga dapat perlakuan
yang sama sejauh datanya ada, dan karakter, orang, serta studio punya pencarian
sendiri. Semuanya data MyAnimeList lewat Tenrai, dan kartunya bilang begitu di
footer-nya.

## Mencari, dan apa yang terjadi kalau judulnya ambigu {#searching-and-what-happens-when-a-title-is-ambiguous}

`/anime search query:<text>` dan `/manga search query:<text>` mengembalikan
maksimal sepuluh hasil dengan menu di bawahnya. Pilih satu, dan daftarnya
berubah jadi kartu lengkap judul itu. Menunya hidup selama semenit dan hanya
menjawab kamu; kalau waktunya habis, hasilnya tetap bisa dibaca dan bot bilang
menunya sudah hilang, bukan meninggalkan tombol mati di situ.

Command yang langsung menerima `title` — `/anime info title:<text>`,
`/anime episodes`, `/manga info`, dan saudara-saudaranya — menentukan maksud teks
itu untukmu, dengan urutan ini:

1. Angka dianggap id MyAnimeList (angka di URL MyAnimeList) dan melewatkan
   pencarian sama sekali. Ini cara paling bisa diandalkan untuk menyebut
   sebuah remake.
2. Satu hasil pencarian, atau satu kecocokan judul yang persis, langsung
   dipakai apa adanya. Pencocokannya mengabaikan huruf besar-kecil, spasi, dan
   tanda hubung, dan memeriksa judul default maupun judul bahasa Inggrisnya.
3. Apa pun yang benar-benar ambigu dapat menu, bukan tebakan. Kalau ada
   beberapa kecocokan persis, menunya dipersempit ke yang itu saja; selain itu,
   seluruh daftar hasilnya ikut bermain. Kalau tak ada yang memilih dalam
   semenit itu, bot tidak menebak — dia menghapus menunya dan memberi tahumu
   secara privat.

Itu berlaku untuk manga persis seperti untuk anime. Menu manga membedakan
entri berjudul sama lewat tipe, status, dan panjangnya, karena manga tidak
membawa tahun seperti anime.

Kalau sebuah judul tidak muncul, coba judul yang satunya. MyAnimeList
mengindeks nama Jepang dan Inggris, tapi tidak selalu yang kamu harapkan, dan
bot tidak mengurutkan ulang apa yang pencarian kembalikan — di luar aturan
kecocokan persis di atas, urutan yang kamu lihat adalah urutan pemberian
MyAnimeList.

## Apa yang bisa kamu tanyakan tentang sebuah anime {#what-you-can-ask-about-an-anime}

- **`/anime info`** — skor, peringkat, sinopsis, genre, studio, dan fakta
  utama lainnya, lengkap dengan tautan ke MyAnimeList.
- **`/anime characters`** dan **`/anime staff`** — lima belas pertama dari
  masing-masing. Karakter datang bersama perannya dan pengisi suara Jepangnya
  kalau memang tercantum.
- **`/anime episodes`** — daftar episode, sepuluh per halaman, dengan tanggal
  tayang, skor, dan tanda filler/recap. Bot menyusuri maksimal lima belas
  halaman daftar sumbernya, yang cukup untuk acara yang sangat panjang; kalau
  sebuah acara masih lebih panjang lagi, kartunya bilang dia berhenti dan
  menunjuk ke daftar lengkapnya, bukan diam-diam berakhir lebih awal.
- **`/anime news`** — maksimal sepuluh berita terkait.
- **`/anime forum`** — thread diskusi episode, karena memang itu yang sumber
  datanya sajikan; topik umum tidak ada di dalamnya. `order` memilih komentar
  terbanyak (default-nya), nomor episode, atau aktivitas terbaru. Forum yang
  sangat ramai berhenti setelah lima halaman sumber, dan kartunya mengakui itu
  juga.
- **`/anime related`** — sekuel, prekuel, spin-off, adaptasi, dan sisanya,
  dikelompokkan dalam urutan baca, bukan urutan datangnya.
- **`/anime countdown`** — kapan episode berikutnya tayang. Yang ini tempatnya
  di [musim dan jadwal](/id/anime-manga/seasons-schedule), yang menjelaskan
  aturan zona waktu di baliknya.

Rekomendasi, ulasan, dan trailer tinggal di halaman
[jelajahi](/id/anime-manga/discovery).

## Manga, karakter, orang, dan studio {#manga-characters-people-and-studios}

Manga punya `search`, `info`, `characters`, dan `random`. Tidak ada daftar
episode atau forum untuk ditunjukkan, jadi command-nya tidak pura-pura ada.
Karakternya dibatasi lima belas, sama seperti anime.

- **`/character search name:<text>`** mengurutkan berdasarkan favorites dan
  menyebut karya asal tiap karakter, karena sepuluh karakter bernama Yui yang
  masing-masing cuma punya angka favorites bukan daftar yang bisa dipilih
  siapa pun. Pencarian pertama butuh waktu sebentar selagi bot memeriksa asal
  tiap hasil; pengulangannya datang dari cache. MyAnimeList sering menuliskan
  nama keluarga duluan, jadi coba tukar urutannya kalau tak ada yang muncul.
- **`/person search name:<text>`** mencakup seiyuu, staf anime, dan penulis
  manga dalam satu katalog, makanya namanya bukan `/seiyuu`. Opsi `credit`
  yang opsional mempersempitnya ke pengisi suara, staf anime, atau penulis
  manga. Di sini, siapa pun yang punya kredit semacam itu terhitung —
  peringkat `/top people` lebih ketat, dan
  [jelajahi](/id/anime-manga/discovery) menjelaskan kenapa.
- **`/studio search name:<text>`** menemukan studio dan produser, lalu
  menunjukkan yang kamu pilih bersama karya berskor terbaiknya. Studio
  tercantum dengan nama produksinya, yang tidak selalu merek di posternya.
- **`/genre list`** mendaftar genre, tema, dan demografi yang command lain
  terima, lengkap dengan jumlah judul tiap-tiapnya. `type:manga` mengganti
  katalognya. Yang ini selalu privat, karena dia bahan rujukan untuk apa pun
  yang mau kamu filter.

## Seberapa segar datanya {#how-fresh-the-data-is}

Hasilnya di-cache, jadi pencarian berulang cepat dan bot tidak menanyai
MyAnimeList tentang judul yang sama sepanjang hari. Dalam praktiknya itu
berarti:

- Pencarian, detail judul, dan daftar discovery bisa berumur sampai **24 jam**.
  Skor atau jumlah episode yang berubah pagi ini mungkin baru muncul besok.
- Daftar musim diperbarui tiap **12 jam**; berita, thread forum, dan jadwal
  harian tiap **jam**.
- Daftar genre bertahan **7 hari**, karena dia hampir tidak bergerak.
- Pilihan acak tidak pernah di-cache. Menyajikan judul "acak" kemarin saat
  layanan tumbang itu bohong, jadi lemparan yang gagal dilaporkan sebagai
  kegagalan.

Saat API sumbernya tidak bisa dihubungi, bot bisa menyajikan salinan cache yang
baru saja kedaluwarsa ketimbang error. Itu disengaja, dan itu juga sebabnya
sebuah kartu sesekali bisa terlihat sedikit tertinggal dari MyAnimeList
sendiri.

Hasilnya privat secara default, dan genre eksplisit difilter menurut channel.
Dua-duanya dapat halaman sendiri:
[konten eksplisit dan cara membagikannya](/id/anime-manga/explicit-content).
