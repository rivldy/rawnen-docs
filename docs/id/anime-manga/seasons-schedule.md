---
title: "Musim dan jadwal"
description: "Apa yang sedang tayang, apa yang datang berikutnya, dan kapan episode turun."
---

Command musim mencakup musim ini, musim berikutnya, dan arsip yang bisa kamu
tanyai menurut tahun dan musim. Jadwal menunjukkan apa yang tayang pada hari
tertentu, dan hitung mundur memberi tahumu berapa lama lagi episode berikutnya
dari sebuah acara. Datanya datang dari MyAnimeList lewat Tenrai.

## Musim mengikuti kalender Jepang {#seasons-run-on-the-japanese-calendar}

Satu musim itu satu kuartal kalender: Januari sampai Maret winter, April sampai
Juni spring, Juli sampai September summer, dan Oktober sampai Desember fall.
Bot menentukan musim "sekarang" memakai tanggal di **Asia/Tokyo**, bukan
tanggalmu atau tanggal server. Di sekitar Tahun Baru, itu berarti musimnya
bisa berganti beberapa jam sebelum berganti di tempatmu tinggal, dan itu benar
untuk kalender siaran Jepang meski kelihatannya kepagian.

- **`/season now`** — anime musim ini.
- **`/season upcoming`** — musim berikutnya secara spesifik, dihitung secara
  eksplisit lalu diambil lewat arsip. Dia sengaja tidak mengembalikan semua
  acara yang sudah diumumkan tapi belum tayang; dua daftar itu sangat berbeda,
  dan yang kedua kebanyakan berisi hal-hal yang belum punya tanggal.
- **`/season archive year:<year> season:<season>`** — musim mana pun dari 1917
  (tempat musim MyAnimeList mulai) sampai lima tahun di depan tahun Jepang
  saat ini. Musim mendatang terisi pelan-pelan, jadi daftar tipis setahun ke
  depan biasanya berarti pengumumannya belum turun.

Ketiganya menerima dua opsi yang sama. `type` mempersempit daftarnya ke TV,
movie, OVA, special, ONA, atau music, dan `sort` mengurutkannya menurut members
(default-nya — kira-kira "yang paling banyak ditonton duluan") atau menurut
skor. Urutan skor di awal musim itu berisik, karena belum banyak orang yang
memberi skor apa pun, tapi dia ada kalau kamu mau.

Ada juga `/season digest`, yang sama sekali bukan command untuk browsing: dia
pratinjau khusus admin untuk rangkuman musim (season digest) otomatis. Lihat
[watchlist dan notifikasi](/id/anime-manga/watchlist-and-alerts).

## Jadwal harian {#the-daily-schedule}

`/schedule today` mendaftar apa yang tayang hari ini, dan
`/schedule day day:<weekday>` mendaftar hari tertentu — yang berikutnya,
termasuk hari ini kalau memang itu yang kamu minta. Acara yang sudah tayang
lebih awal hari itu tetap ada di daftar, karena ini jadwal hari itu, bukan
sisa hari itu.

Hari dikelompokkan menurut **Asia/Tokyo** secara default, karena di situlah
siarannya terjadi. Opsi `timezone` mengubah pengelompokannya, dan dia minta
nama IANA seperti `Asia/Jakarta`, `Europe/London`, atau `America/New_York` —
singkatan tidak bilang aturan daylight saving mana yang kamu maksud, jadi bot
menolak menebaknya. Pengelompokan adalah satu-satunya hal yang opsi itu ubah,
tapi itu penting: acara tengah malam bisa masuk hari sebelumnya di zona waktumu
dan hari ini di Jepang.

Jam tayangnya sendiri berupa timestamp Discord. Setiap penonton melihatnya di
zona waktunya sendiri, apa pun pengelompokan yang kamu minta, jadi jadwal yang
dibagikan tidak perlu dikonversi oleh siapa pun yang membacanya.

Acara yang jam siarannya belum diumumkan masuk ke ujung daftar, berlabel
"Time not announced". Bot tidak akan mengarang jam untuk mereka.

## Hitung mundur {#countdowns}

`/anime countdown title:<text>` menjawab untuk satu acara. Hanya acara yang
sedang tayang dengan slot mingguan yang diketahui yang dapat angka; kasus
lainnya tetap dibedakan supaya balasannya bisa jujur:

- **Sedang tayang dan punya slot** — episode berikutnya sebagai timestamp
  Discord, plus slot mingguannya sendiri. Jam tengah malam Jepang ditangani
  dengan benar, jadi slot Jumat 25:00 terhitung Sabtu 01:00 sambil tetap
  menjadi siaran Jumat.
- **Sudah tamat** — dia bilang begitu. Tidak ada episode berikutnya untuk
  dihitung mundur.
- **Belum tayang** — tanggal tayang perdananya kalau MyAnimeList
  mencantumkannya, tanpa jam mingguan karangan.
- **Sedang tayang, slotnya tidak tercantum** — bot bilang dia tidak bisa
  menghitung mundur, ketimbang memilihkan satu malam yang kedengarannya masuk
  akal.

Satu catatan berlaku untuk semua jam di halaman ini. MyAnimeList mencantumkan
slot mingguan reguler, bukan rilis yang terkonfirmasi, jadi libur, episode
spesial, dan perubahan jadwal bisa menggeser episode sebenarnya tanpa bot tahu.
Hitung mundurnya adalah kapan slot itu datang lagi. Kalau kamu lebih suka
diberi tahu saat itu terjadi, `/anime follow` memposting ke channel pengumuman
servermu — itu dibahas di
[watchlist dan notifikasi](/id/anime-manga/watchlist-and-alerts).
