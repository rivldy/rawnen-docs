---
title: "Watchlist dan notifikasi"
description: "Pantau judul, follow acara yang sedang tayang, dan dapatkan pilihan harian serta rangkuman musim."
---

Watchlist-mu itu milikmu: tambah judul, hapus, dan lihat apa yang sedang kamu
pantau. Fitur terjadwal adalah separuh yang menghadap server, dan admin yang
memilih channel tempat mereka memposting. Data judul datang dari MyAnimeList
lewat Tenrai; daftarnya sendiri tinggal di database bot sendiri, karena sumber
datanya hanya-baca dan tidak ada akun MyAnimeList yang terlibat di mana pun.

## Watchlist-mu {#your-watchlist}

- **`/watchlist add title:<text>`** dan **`/watchlist remove title:<text>`**
  menerima judul atau id MyAnimeList, dengan menu ambiguitas yang sama seperti
  pencarian lain mana pun.
- **`/watchlist list`** menunjukkan apa yang sedang kamu pantau, lengkap dengan
  hitung mundur episode berikutnya untuk judul yang sedang tayang, tanggal
  tayang perdana untuk yang belum mulai, dan "finished" polos untuk sisanya.

Daftarnya milikmu, bukan milik server, jadi dia mengikutimu ke mana pun bot ada,
termasuk DM. Balasannya selalu privat dan tidak ada opsi `share` — daftar
pribadi tidak punya apa-apa untuk tak sengaja terkirim ke publik gara-gara salah
pencet. Dia menampung maksimal **100 judul**, dan dia hanya anime; tidak ada
watchlist manga.

Kalau detail satu judul tidak bisa diambil, baris itu ditandai tidak tersedia
dan sisa daftarnya tetap tampil. Satu request jelek tidak seharusnya membuatmu
kehilangan seluruh daftar.

## Menyiapkan postingan terjadwal (admin) {#setting-up-scheduled-posts-admins}

Tidak ada yang menyala secara default, dan tidak ada channel cadangan. Sampai
admin menyetel satu, tidak ada postingan terjadwal yang pergi ke mana pun.
`/animeconfig` ada di balik gerbang yang sama dengan penyiapan moderasi — pemilik
server, Administrator, atau role admin yang dikonfigurasi — karena postingan
terjadwal bicara atas nama server di channel yang mungkin milik orang lain.

1. **`/animeconfig channel channel:<channel>`** memilih ke mana postingannya
   pergi. Dia harus channel teks atau pengumuman tempat bot bisa melihat channel,
   mengirim pesan, dan menyematkan tautan; bot memeriksa sebelum menyimpan, dan
   bilang begitu kalau dia tidak bisa memposting di sana.
2. **`/animeconfig timezone timezone:<name>`** menyetel jam yang pilihan harian
   dan rangkuman musim ikuti. Dia minta nama IANA seperti `Asia/Jakarta` atau
   `Europe/London`, atau `UTC` polos. Default-nya, kalau kamu tidak pernah
   menyetelnya, adalah UTC — default yang baik dan jarang yang
   server sebenarnya mau.
3. **`/animeconfig toggle feature:<feature> enabled:true`** menyalakan fitur satu
   per satu: notifikasi follow, rangkuman musim, dan anime hari ini. Menyetel
   channel sendirian tidak memulai apa-apa.

`/animeconfig show` mencetak seluruh penyiapannya, dan setiap perubahan membalas
dengan versi terbarunya supaya kamu tidak pernah perlu bertanya-tanya keadaan
semuanya bagaimana. `/animeconfig daily-time hour:<0-23>` menggeser postingan
hariannya, dengan `minute` opsional. `/animeconfig disable` mematikan semuanya
dan melupakan channel-nya dalam satu langkah, yang memang diminta orang yang mau
postingannya berhenti. Follow orang-orang selamat dari disable, jadi menyalakan
notifikasi lagi nanti memungut mereka dari tempat mereka berhenti.

Flag age-restricted channel pengumuman menentukan apakah judul eksplisit boleh
muncul di postingan terjadwal. Lihat
[konten eksplisit dan cara membagikannya](/id/anime-manga/explicit-content).

## Kapan postingan benar-benar terpicu {#when-posts-actually-fire}

Bot memeriksa apa yang jatuh tempo tiap menit, dan sekali langsung saat startup,
supaya postingan yang waktunya lewat selagi bot mati tidak menunggu siklus
berikutnya. Apa arti "jatuh tempo" berbeda tiap fitur, karena mengejar
ketertinggalan dengan masuk akal bukan masalah yang sama tiga kali.

### Notifikasi follow {#follow-notifications}

`/anime follow title:<text>` mendaftarkanmu ke sebuah acara di server itu. Saat
slot siaran mingguannya datang lagi, bot membuat **satu postingan per judul per
slot**, menyebut semua orang yang mengikutinya — bukan DM ke tiap orang, karena
bot yang nge-DM orang soal anime akan di-mute dalam seminggu. Judul dengan
pengikut lebih banyak daripada yang muat di satu pesan menyebut sebanyak yang
bisa dia sebut dan menghitung sisanya.

- **Waktunya mengikuti acaranya, bukan servernya.** Slotnya adalah jam siaran
  Jepang yang MyAnimeList cantumkan, jadi zona waktu server yang dikonfigurasi
  tidak menggesernya. Postingannya menunjukkan jamnya sebagai timestamp Discord,
  yang tiap pembaca lihat secara lokal.
- **Tanpa nomor episode.** Notifikasinya datang dari slot mingguan, bukan dari
  rilis yang terkonfirmasi, dan libur serta episode spesial membuat hitungan
  mingguan meleset dari penomoran sebenarnya. Nomor salah yang percaya diri lebih
  buruk daripada tidak ada nomor, jadi postingannya bilang episode baru
  seharusnya sudah tayang dan berhenti di situ. Finale-nya memang dilabeli
  sebagai finale.
- **Pengejaran ketertinggalan bertahan 24 jam.** Bot yang mati semalaman tetap
  mengumumkan episode tadi malam, termasuk finale yang tayang selama downtime.
  Lewat sehari, slot itu sejarah, bukan berita, dan bot tidak akan mengumumkan
  episode minggu lalu seolah baru saja terjadi.

Acara yang sudah tamat tidak bisa di-follow, karena dia tidak akan pernah memberi
notifikasi dan follow yang diam-diam tidak melakukan apa-apa terbaca seperti bug.
Acara yang belum mulai, atau yang slotnya belum tercantum, diterima dengan
peringatan — dua-duanya biasanya beres sendiri, dan follow-nya tersimpan apa pun
yang terjadi. Kamu bisa follow maksimal **50 judul per server**. `/anime follows`
mendaftar milikmu dan bilang ke mana pengumumannya pergi, dan `/anime unfollow`
menghapus satu tanpa menyentuh follow orang lain atas judul yang sama. Follow
butuh fiturnya disiapkan dulu: kalau tidak ada channel, atau notifikasinya mati,
bot bilang begitu dan tidak menyimpan apa-apa.

### Anime hari ini {#anime-of-the-day}

Satu pilihan sehari, pada **tengah hari di zona waktu server secara default**,
atau kapan pun `/animeconfig daily-time` bilang. Pilihannya memakai pagar yang
sama dengan `/anime random` — ambang bawah skor 7.0, judul eksplisit hanya di
channel age-restricted (dibatasi umur) — dan dia menyingkirkan **90 pilihan
sebelumnya** server itu, supaya fitur harian tidak mulai mengulang dirinya dalam
satu musim.

Pengejaran ketertinggalan bertahan sampai tengah malam lokal dan tidak lebih.
Bot yang mati pada tengah hari memposting nanti di hari yang sama; bot yang mati
sepanjang hari melewatkan hari itu ketimbang memposting dua "anime hari ini"
beruntun. Mengubah jam harian setelah pilihan hari ini terposting berlaku besok,
karena alasan yang sama.

`/anime daily` menunjukkan pilihan hari ini secara privat. Dia tidak pernah
melempar satu sendiri — job terjadwal yang memiliki pilihan hari itu, jadi
bertanya lebih awal tidak bisa memajukan postingannya atau memberi dua orang
jawaban berbeda. Sebelum postingannya keluar, command-nya memberi tahumu kapan
dia datang.

### Rangkuman musim {#season-digest}

Rangkumannya terposting pada **tengah hari di zona waktu server pada 1 Januari,
1 April, 1 Juli, dan 1 Oktober**, mendaftar sepuluh judul musim baru yang paling
banyak ditonton menurut members MyAnimeList. Musimnya datang dari kalender server
sendiri di sini, bukan Jepang, jadi server di Los Angeles tidak diberi tahu
sekarang winter selagi di sana masih 31 Desember.

Pengejaran ketertinggalan berjalan **tujuh hari**. Server yang menyalakan
rangkuman selama minggu pertama musim tetap dapat; yang menyalakannya di tengah
musim menunggu musim berikutnya ketimbang menerima postingan "musim baru" yang
basi. Kalau MyAnimeList belum mencantumkan apa pun yang bisa dipakai, bot tidak
memposting rangkuman kosong — dia terus mencoba di dalam minggu itu.

Admin bisa melihat sebelum berkomitmen: `/season digest` mempratinjau rangkuman
berikutnya yang benar-benar akan terposting, atau yang disebut namanya dengan
`season:current` / `season:next`. Pratinjaunya selalu privat, dia menjelaskan
penyiapan server saat ini, dan dia tidak mengirim apa-apa. Melihatnya tidak bisa
menelan atau menggandakan postingan aslinya.

## Saat ada yang rusak {#when-something-s-broken}

Postingan terjadwal dibangun untuk gagal dengan tenang dan sembuh sendiri:

- Kalau channel pengumumannya dihapus, atau bot kehilangan izin memposting di
  sana, postingan terjadwal beristirahat ketimbang mencoba lagi tiap menit —
  sejam pertama kali, lalu enam jam, lalu sehari paling lama. `/animeconfig show`
  bilang channel-nya sedang beristirahat dan sampai kapan. Mengarahkan
  `/animeconfig channel` ke channel lain langsung menghapus istirahatnya.
- Kalau MyAnimeList tidak bisa menjawab pertanyaan terjadwal, pertanyaan itu
  beristirahat lima belas menit sebelum percobaan berikutnya. Data cache
  menutupi sebagian besar outage, jadi ini kebanyakan menyentuh lemparan harian,
  yang tidak pernah di-cache.
- Restart tidak bisa menghasilkan duplikat. Ada-tidaknya sebuah postingan
  diputuskan dari penanda di database, bukan dari memori, jadi hal terburuk yang
  restart makan adalah satu percobaan ulang.
