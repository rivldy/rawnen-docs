---
title: "Kebijakan Privasi"
description: "Apa yang Rawnen simpan, dan kenapa."
---

::: warning Draf — belum kebijakan yang selesai
Penjelasan data di bawah sudah diperiksa terhadap skema database bot dan kode logging
serta caching-nya, jadi mereka menjelaskan apa yang kode saat ini sebenarnya lakukan.
Bagian yang hanya bisa pemilik bot putuskan — berapa lama catatan disimpan, cara kamu
meminta penghapusan, dan cara menghubungi — masih ditandai **TODO**. Sampai itu diisi,
halaman ini belum kebijakan yang selesai, dan dia tidak seharusnya ditautkan dari
halaman aplikasi bot atau diajukan untuk verifikasi Discord sebagai kebijakan.
:::

Rawnen adalah bot Discord yang mengerjakan moderasi dan pencarian anime. Dia
menyimpan apa yang dia butuhkan untuk membuat fitur itu bekerja di database
SQLite-nya sendiri, dan dia menulis log operasional selagi berjalan. Tidak ada layanan
analitik, iklan, atau pelacakan di mana pun di dalamnya, dan tak ada di sini yang
dijual atau dibagikan untuk pemasaran.

::: info Catatan terjemahan
Kalau ada perbedaan antara versi ini dan versi bahasa Inggris, yang berlaku versi
bahasa Inggrisnya.
:::

Satu pembedaan penting di seluruh halaman ini. Bot **melihat** lebih banyak daripada
yang dia **simpan**: automod tidak bisa memeriksa pesan tanpa membacanya, tapi membaca
pesan dan menyimpan salinannya itu dua hal berbeda. Halaman ini mencakup dua-duanya,
dan bilang yang mana yang mana.

## Apa yang bot simpan {#what-the-bot-stores}

### Konfigurasi server {#server-configuration}

Setelan yang admin server pilih, disimpan per server:

- **Penyiapan moderasi** — ID server, ID channel log moderasinya, dan ID role yang
  diizinkan menjalankan command moderasi.
- **Aturan automod** — apakah automod menyala, ambang spam, mention, dan kata kasarnya,
  apakah dia menghapus pesan yang melanggar, setelan eskalasi pelanggar berulangnya,
  channel dan role mana pun yang dikecualikan darinya, dan daftar kata kasar kustom
  server kalau admin menyetel satu. Daftar kata itu disimpan seperti diketik, karena
  dialah aturannya sendiri.
- **Postingan anime terjadwal** — channel pengumuman, zona waktu yang admin pilih untuk
  server, yang mana dari notifikasi follow, rangkuman musim, dan pilihan harian yang
  menyala, dan jam berapa pilihan hariannya keluar. Bot juga mengingat postingan mana
  yang sudah dia kirim — judulnya, tanggal atau musim untuknya, dan ID pesan Discord
  yang dia posting — supaya restart tidak memposting hal yang sama dua kali. Pilihan
  harian tinggal sebagai riwayat apa yang pernah dipilih, dan dari situlah bot
  menghindari mengulang judul.

### Riwayat moderasi {#moderation-history}

Setiap tindakan moderasi dapat catatan, terikat ke server tempat dia terjadi:
peringatan, kick, ban dan unban, timeout dan pencabutannya, purge, pelanggaran
automod, dan timeout otomatis yang pelanggaran berulang berujung padanya.

Sebuah catatan memegang tindakannya, ID server, kapan dia terjadi, dan **ID pengguna
Discord sekaligus username pada saat itu** dari orang yang bertindak dan orang yang
ditindak. Username disimpan di samping ID supaya riwayat tetap terbaca masuk akal
setelah seseorang meninggalkan server atau mengganti namanya. Catatannya juga memegang
detail yang milik jenis tindakan itu — panjang sebuah timeout, berapa pesan yang purge
hapus dan dari channel mana (nama dan ID-nya), berapa hari pesan yang ban hapus, atau
aturan automod mana yang sebuah pesan picu dan apakah bot menghapusnya.

Dua kolom layak dapat kata-kata polos, karena mereka teks bebas:

- **Alasan yang moderator ketik** disimpan seperti diketik. Apa pun yang moderator
  tulis di alasan adalah yang ada di database, dan itu juga yang orang yang ditindak
  biasanya terima lewat pesan langsung.
- **Alasan catatan automod menjelaskan aturannya, bukan pesannya.** Dia menyebut
  pelanggarannya dan rinciannya — untuk kata kasar, kata mana dari daftar yang server
  konfigurasi yang cocok; untuk tautan mencurigakan, domain yang membuatnya
  mencurigakan; untuk mention atau spam, jumlahnya. Pesannya sendiri tidak ada di
  catatan. Bagian berikutnya membahas satu-satunya tempat teksnya memang pergi.

Riwayat moderasi itu per server. Staf satu server tidak bisa memakai bot untuk melihat
apa yang terjadi di yang lain, dan command `/history` menjawab secara privat ke orang
yang punya izin moderasi.

### Fitur anime {#anime-features}

Yang ini ada karena kamu memakai fiturnya, dan mereka dikunci menurut ID pengguna
Discord:

- **Watchlist** — per pengguna, bukan per server, jadi daftarmu mengikutimu. Tiap entri
  memegang ID MyAnimeList, judul, dan tautan anime-nya, kapan kamu menambahkannya, dan
  apakah judulnya ditandai eksplisit. Flag terakhir itu ada supaya bot bisa menyingkirkan
  judul eksplisit dari channel tempat mereka tidak pantas; dia memang berarti database
  mencatat bahwa judul yang kamu simpan membawa flag itu.
- **Follow** — per server dan per pengguna, karena notifikasi pergi ke channel pengumuman
  server dan menyebut orang yang mengikuti sebuah judul. Kolom yang sama seperti entri
  watchlist, termasuk flag eksplisitnya. Karena notifikasi menyebutmu di channel itu,
  mengikuti sebuah judul tidak privat dari server.
- **Skor kuis** — per server dan per pengguna: total poin, berapa jawaban yang benar,
  berapa yang kamu berikan, dan kapan skornya terakhir berubah. Jawaban perorangan tidak
  disimpan; satu ronde melipat ke dalam total ini saat dia tutup. Skor jadi bahan
  leaderboard server, yang bisa siapa pun di server lihat.
- **Polling versus** — channel dan pesan tempat pollingnya tinggal, siapa yang
  membuatnya, dua judulnya lengkap dengan ID MyAnimeList dan skornya, dan kapan dia
  tutup. Suara disimpan sebagai ID pengguna plus sisi mana yang kamu pilih, karena bot
  harus menghentikan suara ganda dan membiarkanmu berubah pikiran. Hitungannya publik di
  channel; bot tidak menerbitkan siapa memilih ke mana, tapi suara perorangannya ada di
  database, dan polling yang sudah tutup tidak dihapus saat mereka berakhir.

### Cache data anime dan manga {#a-cache-of-anime-and-manga-data}

Pencarian di-cache supaya pertanyaan berulang tidak menghajar API sumbernya tiap kali.
Entri cache adalah request API-nya sendiri plus responsnya, dan itu punya konsekuensi
yang layak dinyatakan dengan polos: **untuk sebuah pencarian, kata yang kamu cari adalah
bagian dari request yang tersimpan.** Entrinya tidak membawa ID pengguna, tidak ada ID
server, dan tak ada yang menautkannya ke siapa pun yang bertanya — pencarian sebuah judul
terlihat sama siapa pun yang menjalankannya, dan cache-nya dibagikan ke setiap server
tempat bot berada. Tapi istilah pencariannya sendiri duduk di database sampai entrinya
kedaluwarsa.

Responsnya adalah data katalog publik dari MyAnimeList: judul, sinopsis, skor, episode,
karakter, staf, dan juga hal-hal seperti ulasan, berita, dan daftar forum di tempat
sebuah command menunjukkannya. Itu informasi tentang anime dan tentang akun MyAnimeList
publik, bukan tentang pengguna Discord.

Entri cache kedaluwarsa sendiri — sejam untuk jadwal dan berita, sehari untuk kebanyakan
pencarian, seminggu untuk daftar genre. Entri yang sudah kedaluwarsa masih bisa disajikan
sampai tujuh hari lagi kalau API sumbernya mati, dan lalu dia dipangkas. Pilihan acak
sama sekali tidak di-cache.

### Log operasional {#operational-logs}

Selagi berjalan, bot mencatat log ke konsolnya sendiri, dan siapa pun yang meng-host-nya
bisa membaca log itu. Ini catatan terluas yang bot buat, jadi dia dapat bagiannya sendiri,
bukan catatan kaki:

- **Setiap slash command**, lengkap dengan nama command-nya, ID pengguna dan username-mu,
  dan ID serta nama servernya (atau fakta bahwa itu pesan langsung). Opsi yang kamu ketik
  tidak ada di baris ini.
- **Aktivitas automod** — bahwa sebuah pelanggaran ditangani atau eskalasi diterapkan atau
  dilewatkan, lengkap dengan server, pengguna, kode pelanggarannya, dan apakah pesannya
  dihapus. Teks pesan tidak dicatat di log.
- **Pencarian anime yang gagal atau dicoba ulang**, lengkap dengan request API yang gagal.
  Seperti cache, pencarian yang gagal menaruh istilah pencariannya di baris log, meski
  bukan siapa yang mencari.
- **Gambar kuis**, menurut ID MyAnimeList dan alamat gambar, dan informasi kesehatan umum:
  penyambungan ulang gateway, interaksi lambat, jalannya penjadwal, dan pesan error
  lengkap dengan stack trace.

## Isi pesan {#message-content}

Automod membaca teks pesan di server tempat dia berada, termasuk pesan yang diedit, dan
memeriksanya terhadap aturan server itu. Pesan yang lolos tidak meninggalkan catatan. Bot
tidak menyimpan isi pesan di database-nya, dan dia tidak menuliskan teks pesan ke log-nya.

Ada satu pengecualian, dan dia disengaja. Saat automod menindak sebuah pesan, laporan yang
dia posting ke **channel log moderasi server itu sendiri** mengutip maksimal 400 karakter
pertama pesannya, di-escape supaya tautan dan mention di dalamnya tidak bisa melakukan
apa-apa. Moderator tidak bisa menilai penghapusan yang tidak bisa mereka lihat. Kutipan
itu tinggal di Discord, di channel yang admin server pilih dan kendalikan — mereka bisa
menghapusnya, dan bot tidak menyimpan salinannya sendiri. Kalau sebuah server belum
menyiapkan log moderasi, tak ada tempat mempostingnya, dan dia tidak disimpan di mana pun
lain.

Beberapa hal terkait:

- Penghitung anti-spam memegang timestamp pesan per pengguna per server, hanya di memori,
  selama jendela spam-nya. Restart menghapusnya.
- Purge mengambil pesan terbaru untuk menghapusnya. Dia mencatat berapa yang hilang dan
  dari channel mana, tak pernah apa kata mereka.
- Bot sama sekali tidak menerima event pesan langsung. Dia bisa mengirimimu pemberitahuan
  moderasi lewat DM, tapi DM-mu bukan sesuatu yang dia baca.

## Apa yang bot tidak kumpulkan {#what-the-bot-doesn-t-collect}

Tak ada di luar yang di atas. Terutama: tak ada alamat email, kata sandi, atau detail
pembayaran; tak ada alamat IP atau informasi perangkat; tak ada lokasi, di luar zona waktu
yang admin pilih untuk postingan terjadwal sebuah server; tak ada aktivitas suara atau
presence; tak ada lampiran, gambar, atau berkas lain yang orang posting; dan tak ada avatar
atau data profil di penyimpanan — di tempat sebuah kartu menunjukkan avatar, Discord yang
menyajikannya secara live. Bot juga tidak membangun profil tentangmu lintas server.
Watchlist-mu mengikutimu karena dia milikmu; riwayat moderasi, follow, dan skor kuis tinggal
di server tempat mereka terjadi.

## Layanan yang bot ajak bicara {#services-the-bot-talks-to}

- **Discord**, jelas — di situlah bot tinggal, dan semua yang bot terima atau posting pergi
  lewat Discord di bawah [kebijakan privasi Discord sendiri](https://discord.com/privacy).
- **Tenrai**, API yang menyajikan data MyAnimeList, untuk pencarian anime dan manga. Sebuah
  request berisi pencariannya sendiri — judul yang kamu cari, ID MyAnimeList, sebuah musim,
  filter genre — dan tak ada yang mengidentifikasimu: tak ada ID pengguna, tak ada username,
  tak ada server. Tenrai melihat request bot, bukan milikmu. Pencarian yang di-cache sama
  sekali tidak keluar.
- **Server gambar MyAnimeList**, saat ronde kuis mengunduh gambar untuk diposting.
  Request-nya untuk alamat gambar publik yang API kembalikan.

Itu seluruh daftarnya. Bot tidak mengirim datamu ke layanan lain mana pun, dan dia tidak
menghubungi MyAnimeList dengan apa pun tentangmu.

## Retensi dan penghapusan {#retention-and-deletion}

Apa yang kodenya lakukan hari ini, dinyatakan sebagai fakta, bukan janji:

- Cache anime dan penanda notifikasi follow lama dipangkas secara otomatis, seperti
  dijelaskan di atas. **Tak ada yang lain yang begitu.** Riwayat moderasi, skor kuis, polling
  versus yang sudah tutup dan suaranya, watchlist, follow, dan setelan server tinggal sampai
  seseorang menghapusnya.
- **Menghapus bot dari server tidak menghapus data server itu.** Kodenya tidak punya handler
  untuk bot pergi, jadi setelan dan riwayat tersisa di database, dan mereka masih akan ada di
  situ kalau botnya kembali.
- Kamu bisa menghapus sebagian datamu sendiri: entri watchlist dan follow punya command
  penghapusan, dan admin server bisa mengubah atau mengosongkan setelannya. Tak ada command
  mandiri untuk skor kuis, suara, atau riwayat moderasi.
- Cadangan, kalau operatornya mengambilnya, adalah salinan database yang sama, jadi
  penghapusan belum selesai sampai cadangan yang memuatnya ikut habis umurnya juga.

::: danger TODO — keputusan pemilik dibutuhkan sebelum ini jadi kebijakan sungguhan
Yang berikut bukan fakta tentang kodenya, jadi mereka belum diputuskan di sini:

- **Masa retensi.** Berapa lama riwayat moderasi, skor kuis, polling yang sudah tutup, dan
  log operasional disimpan, dan apakah bot seharusnya menghapus data server saat dia dihapus
  (saat ini dia tidak — mengubah itu adalah perubahan kode sekaligus baris kebijakan).
- **Cara seseorang meminta datanya dihapus atau diekspor**, cara identitasnya diperiksa,
  berapa lama prosesnya, dan apa yang terjadi pada catatan moderasi yang staf server mungkin
  punya alasan sah untuk menyimpannya.
- **Siapa yang bisa mengakses database dan log**, dan cara cadangan ditangani.
- **Cara kontak** untuk pertanyaan privasi, tanggal berlaku, dan cara perubahan kebijakan ini
  diumumkan.
- **Bahasa umur dan yurisdiksi**, kalau pemiliknya mau — umur minimum Discord sendiri sudah
  berlaku untuk semua orang yang memakai botnya.
:::

## Perubahan {#changes}

**TODO:** cara pembaruan kebijakan ini akan diumumkan, dan di mana tanggal versi saat ini akan
tinggal. Penjelasan data di atas seharusnya diperiksa ulang terhadap skemanya kapan pun sebuah
fitur menambahkan penyimpanan, karena kebijakan yang akurat hari ini jadi basi begitu
database-nya menumbuhkan satu tabel.
