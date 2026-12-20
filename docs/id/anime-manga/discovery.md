---
title: "Jelajahi"
description: "Daftar teratas, pilihan acak, rekomendasi, ulasan, dan trailer."
---

Discovery itu untuk saat kamu belum punya judul di kepala: daftar teratas,
pilihan acak, rekomendasi berdasarkan sesuatu yang kamu suka, ulasan, dan
trailer. Peringkat dan suaranya milik MyAnimeList, disajikan lewat Tenrai — bot
memfilter dan menampilkannya, tapi dia tidak punya pendapat sendiri soal apa
yang pantas di mana.

## Daftar teratas {#top-lists}

`/top` punya empat peringkat, dan masing-masing mengambil seratus entri teratas
dalam satu request yang di-cache. Membuka-buka halaman peringkatnya setelah itu
tidak makan biaya apa-apa.

- **`/top anime`** dan **`/top manga`** mengurutkan menurut skor kecuali kamu
  bilang lain. Opsi `filter` mengganti anime ke yang sedang tayang, yang akan
  datang, menurut popularitas, atau menurut favorites; manga dapat yang sedang
  terbit sebagai ganti yang sedang tayang. `type` mempersempit ke satu format
  (TV, movie, OVA, dan seterusnya, atau manga, light novel, manhwa, dan
  saudara-saudaranya), dan `genre` menerima genre, tema, atau demografi apa pun
  sebagai teks.
- **`/top characters`** mengurutkan menurut favorites. `role` membatasinya ke
  karakter utama atau pendukung, dan `airing:true` hanya menyimpan karakter
  dari sesuatu yang sedang tayang sekarang.
- **`/top people`** mengurutkan seiyuu, staf, dan penulis manga bersama-sama
  menurut favorites, atau satu jenis sekali jalan lewat `credit`.

Posisi di sebuah daftar adalah peringkat yang kamu minta, bukan peringkat skor
keseluruhan MyAnimeList. Ketiga menurut popularitas di antara movie itu posisi
ketiga yang sungguhan, cuma bukan yang sama dengan yang kartu judulnya sendiri
laporkan.

### Peringkat orang punya ambang bawah, dan kartunya mengakuinya {#the-people-ranking-has-floors-and-the-card-admits-it}

Meminta "penulis manga" ke MyAnimeList secara polos berarti siapa pun yang punya
setidaknya satu kredit manga, diurutkan menurut favorites — yang menaruh
pengisi suara terkenal dengan satu kredit cerita di atas para penulisnya. Itu
bisa dibela secara teknis dan sama sekali tidak berguna, jadi peringkat
berkredit menuntut lebih dari sekadar cameo:

- **Penulis manga** butuh setidaknya **3 kredit manga**.
- **Pengisi suara** butuh setidaknya **10 peran suara**, supaya cameo seorang
  sutradara tidak terhitung seiyuu.
- **Staf anime** butuh setidaknya **5 kredit anime dan tidak lebih dari 5 peran
  suara**. Separuh kedua itu ada karena sumber datanya menghitung kerja suara ke
  dalam kredit anime, jadi ambang bawah sendirian tetap meloloskan seiyuu
  terkenal. Mangaka tetap muncul di sini, dan itu benar: MyAnimeList
  mengkreditkan kreator asli sebagai staf di setiap adaptasi.

Ambang bawah itu pilihan, dan dia punya harga. Jenius satu karya atau seiyuu yang
terkenal karena dua peran tidak akan muncul di daftar berkredit. `/top people`
tanpa filter tetap punya semua orang, dan `/person search` tidak menerapkan
ambang bawah sama sekali.

### Nama genre itu pemaaf {#genre-names-are-forgiving}

Di mana pun opsi `genre` muncul, kamu mengetiknya sebagai teks: `Action`,
`Isekai`, `slice of life`. Pencocokannya mengabaikan huruf besar-kecil, spasi,
dan tanda hubung, dan kecocokan sebagian yang unik diterima. Yang ambigu tidak
ditebak — bot menyebut kandidatnya dan memintamu lebih spesifik. `/genre list`
menunjukkan semua yang bisa kamu ketik, lengkap dengan jumlahnya.

## Pilihan acak {#random-picks}

`/anime random` dan `/manga random` melempar satu judul, dengan **ambang bawah
skor 7.0 secara default**, supaya "kejutkan aku" tidak kebanyakan mengembalikan
hal-hal yang tidak ditamatkan siapa pun. `min_score` menggeser ambangnya ke mana
pun dari 0 sampai 10, dan `min_score:0` menghapusnya sama sekali kalau kamu
lebih suka kekacauan penuh. Satu pengecualian: kalau kamu meminta judul yang
akan datang tanpa menyetel skor, ambang defaultnya minggir, karena judul yang
belum tayang tidak punya skor dan sebuah default tidak seharusnya membuat
command polos selalu gagal. Ambang yang kamu setel sendiri selalu dihormati.

Filter lainnya adalah `genre`, `type`, `status` (airing, finished, upcoming
untuk anime; publishing, finished, upcoming, on hiatus, discontinued untuk
manga), dan `year_from` / `year_to` untuk tahun mulainya, antara 1900 dan 2100.
Kalau tak ada yang cocok, bot bilang begitu dan menyarankan melonggarkan skor
atau tahunnya, karena dua itu biasanya biang keroknya. Filter berlipat lebih
cepat daripada kelihatannya.

`/character random` bekerja dengan cara yang sama dengan ambang yang berbeda:
setidaknya **1,000 favorites** secara default, bisa diatur lewat `min_favorites`
(0 berarti siapa pun), plus `role` opsional. Karakter tanpa gambar sungguhan
selalu disingkirkan. Tidak ada alasan bagus untuk meminta placeholder tanda
tanya.

## Rekomendasi, ulasan, dan trailer {#recommendations-reviews-and-trailers}

- **`/anime recommend title:<text>`** mendaftar apa yang penggemar sebuah judul
  rekomendasikan berikutnya, suara terbanyak duluan, lengkap dengan jumlah
  suaranya dan tautan ke alasan orang memasangkan keduanya. Ini rekomendasi
  pengguna MyAnimeList, jadi baca suaranya sebagai tingkat keyakinannya:
  pasangan dengan ratusan suara itu konsensus, dan yang dua suara itu dua orang.
- **`/anime reviews title:<text>`** menunjukkan maksimal sepuluh ulasan, satu per
  halaman, yang paling membantu duluan kecuali `sort` bilang terbaru atau
  terlama. Ulasan spoiler dan ulasan awal disembunyikan secara default.
  `spoilers:true` menyertakan dua-duanya, tapi teks spoilernya tetap duduk di
  balik tanda spoiler Discord, karena kamu memilih ikut sekali tidak seharusnya
  membocorkan ceritanya ke semua orang lain yang membaca channel. Ulasan panjang
  dipangkas dengan teks lengkapnya sejauh satu tautan.
- **`/anime trailer title:<text>`** mengumpulkan trailer dan promo resmi yang
  MyAnimeList cantumkan, tanpa duplikat, dengan trailer utamanya duluan. Video
  episode dan musik tetap di luar — command-nya menjanjikan trailer. Judul lama
  dan yang tak dikenal sering tidak punya satu pun, dan jawaban kosong di situ
  adalah jawaban sungguhan, bukan kegagalan pencarian.

Kalau sebuah judul belum punya rekomendasi, `/anime related` tetap punya sekuel
dan spin-off-nya, dan pilihan acak berfilter genre adalah pengganti yang lumayan.
