---
title: "Konten eksplisit dan cara membagikannya"
description: "Kenapa sebagian genre hanya muncul di channel age-restricted, dan cara sharing bekerja."
---

Dua aturan berjalan lewat setiap command anime, dan dua-duanya layak diketahui
sebelum salah satunya mengejutkanmu. Judul eksplisit mengikuti channel, dan
balasan privat kecuali kamu minta membagikannya.

## Apa yang terhitung eksplisit {#what-counts-as-explicit}

Sebuah judul eksplisit saat MyAnimeList memberinya rating **Rx**, atau saat genre
atau temanya menyertakan **Hentai** atau **Erotica**. Itu seluruh definisinya —
bot tidak memelihara daftarnya sendiri, dan dia tidak menilai judul dari sinopsis
atau gambar sampulnya. Kalau MyAnimeList belum menandai sesuatu, bot
memperlakukannya sebagai reguler, jadi filter ini hanya sebaik katalog di
belakangnya.

Karakter dan orang tidak membawa ratingnya sendiri, jadi untuk yang itu bot
bersandar pada flag safe-for-work sumber datanya, yang menyingkirkan entri yang
hanya muncul di judul eksplisit. Rekomendasi dan relasi bekerja dengan cara yang
sama, karena alasan yang sama: entrinya tidak menyertakan rating untuk diperiksa
secara lokal.

## Judul eksplisit mengikuti channel {#explicit-titles-follow-the-channel}

Rawnen membaca flag age-restricted Discord sendiri pada channel tempat kamu
menjalankan command-nya. Di channel reguler, genre eksplisit tidak didaftar,
judul eksplisit difilter keluar dari hasil, dan meminta satu secara langsung —
lewat judul atau lewat id MyAnimeList — dapat penolakan ketimbang kartu. Di
channel age-restricted (dibatasi umur), tak ada pemfilteran itu yang terjadi.
Thread mewarisi flag-nya dari channel induknya, dan DM terhitung reguler, karena
mereka sama sekali tidak punya flag.

Bot memeriksa secara lokal di atas meminta sumber datanya memfilter, karena flag
sumbernya pernah meloloskan judul eksplisit sebelumnya. Pilihan acak yang tetap
lolos dilempar ulang beberapa kali, dan kalau katalognya terus menyerahkan judul
eksplisit bot bilang begitu dengan polos ketimbang menunjukkan satu.

Beberapa tempat layak disebut:

- **Judul tersimpan tetap tersimpan, tapi tersembunyi.** Judul eksplisit di
  watchlist-mu atau di follow-mu tampil sebagai baris tersembunyi dengan id
  MyAnimeList-nya di channel reguler — tanpa judul, tanpa tautan. Id-nya ada di
  situ dengan sengaja: menghapus atau unfollow lewat id bekerja dari mana pun,
  jadi kamu tidak pernah terjebak dengan sesuatu yang hanya bisa kamu hapus dari
  channel tertentu.
- **Postingan terjadwal mengikuti channel pengumuman.** Menjalankan
  `/anime follow` di channel age-restricted tidak cukup kalau channel
  pengumumannya reguler, karena di situlah postingannya akan mendarat. Bot
  menolak follow-nya dan bilang flag mana yang terhitung. Pilihan harian dan
  rangkuman musim memfilter dengan cara yang sama, dan admin yang mempratinjau
  rangkumannya dari channel reguler melihat judul eksplisit tersembunyi meski
  postingan aslinya mungkin menyertakannya — pratinjaunya bilang begitu saat itu
  berlaku.
- **Penolakan judul dan kegagalan tetap privat.** Saat pencarian anime atau manga
  menolak judul eksplisit atau tidak menemukan kecocokan untuk yang kamu ketik,
  dan saat pencarian mana pun gagal di sumbernya, jawabannya pergi ke kamu saja
  meski kamu memberi `share:true`. Meminta memposting hasil bukan meminta
  memposting apa yang kamu cari, dan placeholder publik dihapus sebelum jawaban
  privatnya supaya tak ada yang tertinggal menggantung di channel juga.

::: info Kalau channel age-restricted tetap terlihat reguler
Ini benar-benar pernah terjadi, dan bot bukan masalahnya: antarmuka Discord
menunjukkan sakelar age-restricted sebagai menyala selagi API-nya tetap melaporkan
channel-nya sebagai reguler. Menghidup-matikan Age-Restricted Server di Server
Settings, lalu menyalakan lagi pembatasan umur channel-nya, menyinkronkannya
ulang. Channel age-restricted yang baru dibuat bekerja seketika — cara cepat
untuk tahu apakah kamu sedang melihat masalah channel atau masalah bot.
:::

## Balasan privat kecuali kamu membagikannya {#replies-are-private-unless-you-share-them}

Aturannya singkat: browsing itu privat, pertunjukan itu publik. Mencari sesuatu
tidak seharusnya memenuhi channel dengan embed yang tak diminta siapa pun, jadi
command browsing hanya menjawab kamu, dan `share:true` memposting seluruhnya —
menu, halaman, dan semuanya — saat kamu benar-benar mau channel melihatnya.

**Yang ini menerima `share`:** sisi browsing `/anime` (search, info, characters,
staff, episodes, news, forum, countdown, random, recommend, reviews, trailer,
related), semua yang ada di bawah `/manga`, `/character`, `/person`, `/studio`,
`/top`, dan `/schedule`, tiga daftar `/season`, dan `/quiz leaderboard`.

**Yang ini selalu privat, tanpa opsi `share` sama sekali:** watchlist-mu, follow
dan command yang mengubahnya, `/anime daily` (postingan terjadwalnya sudah menaruh
pilihannya di channel sekali sehari, jadi bertanya lagi tidak seharusnya
mempostingnya ulang), `/genre list`, `/animeconfig`, pratinjau `/season digest`,
dan penyiapan versus. Tak ada di situ yang bisa tak sengaja terkirim ke publik
gara-gara salah pencet.

**Yang ini selalu publik:** ronde kuis dan pengungkapan jawabannya, polling versus,
dan postingan terjadwal yang admin ikutkan sebuah channel ke dalamnya. Mereka
butuh penonton, dan tombol pesan privat toh tidak akan hidup lebih lama daripada
interaksinya. Jawaban dan hasil kuismu sendiri tetap privat — lihat
[kuis dan versus](/id/anime-manga/quiz-versus).

Discord memutuskan keterlihatan sebuah balasan sebelum bot tahu apakah sebuah
pencarian akan ternyata ambigu, jadi tak ada "menu privat, hasil publik" yang jujur
tanpa memposting pesan kedua dan membersihkan yang pertama. Membagikan berarti
membagikan menunya juga. Satu-satunya pengecualian adalah menu ambiguitas yang tak
disentuh siapa pun: dia kedaluwarsa setelah semenit, dan bot menghapus seluruh
pesannya ketimbang meninggalkan daftar kandidat duduk di channel dengan penjelasan
di bawahnya. Menu pencarian yang kedaluwarsa menyimpan hasilnya, karena yang itu
memang layak dibagikan sejak awal.

## Daftar yang dibagikan milik semua orang, menu tidak {#shared-lists-belong-to-everyone-menus-don-t}

Daftar yang dibagikan tetap bisa dipakai orang selain siapa pun yang menjalankan
command-nya, dan dia melakukan itu tanpa siapa pun berkelahi memperebutkan satu
halaman.

Kalau kamu menekan tombol halaman di daftar bagikan orang lain, kamu dapat
**salinan privatmu sendiri**, dibuka di tempat tombol yang kamu tekan akan
membawamu — Next di halaman tiga membuka halaman empat, karena kamu minta lanjut
membaca, bukan mulai lagi. Pesan bagikannya tetap di bawah kendali pemiliknya dan
tidak bergerak di bawahmu. Salinanmu punya tombolnya sendiri dan dua menitnya
sendiri, jadi dia tetap bekerja meski daftar bagikannya kedaluwarsa duluan. Satu
salinan hidup per orang per daftar sudah cukup, jadi tekanan kedua di tombol
bagikannya menunjukmu ke salinan yang sudah kamu punya ketimbang menumpuk pesan
privat.

Tombol halaman hidup dua menit apa pun yang terjadi. Saat mereka kedaluwarsa, bot
menghapusnya dan bilang begitu; halaman tempatmu berhenti tetap persis seperti
adanya.

Menu pilihan adalah kebalikannya, dengan sengaja. Sebuah menu milik siapa pun yang
menjalankan command-nya, karena pilihan orang lain akan menimpa jawaban atas
pertanyaan yang tidak mereka tanyakan. Mencoba satu membuatmu dapat catatan privat
sopan yang bilang begitu, ketimbang klik yang Discord laporkan sebagai bot tidak
merespons — dan menunya tetap hidup untuk pemiliknya. Jalankan command-nya sendiri
kalau kamu mau hasilmu sendiri; kamu akan dapat menu yang tak bisa dihabiskan orang
lain.
