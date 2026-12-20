---
title: "Izin"
description: "Apa yang Rawnen minta, dan kenapa tiap izin itu dibutuhkan."
---

Bot moderasi memang butuh izin yang layak kamu curigai, jadi halaman ini
menjelaskan tiap izinnya alih-alih memintamu percaya begitu saja. Ada sembilan,
semuanya berjumlah integer `1374389627910` di tautan undangan, dan tiap baris
di bawah ini menyebutkan fitur yang berhenti bekerja tanpa izin itu.

Administrator tidak termasuk di dalamnya, begitu juga Manage Roles, Manage
Channels, Mention Everyone, Manage Server, atau apa pun yang berkaitan dengan
voice. Tidak ada bagian bot ini yang membuat channel, mengedit role, masuk
voice, atau mem-ping seluruh server.

## Apa yang botnya minta {#what-the-bot-asks-for}

| Izin | Yang dijalankannya |
| --- | --- |
| **View Channel** | Dasarnya. Channel yang tidak bisa bot lihat adalah channel yang tidak bisa ia moderasi, jadikan tempat log, atau tempat ia memposting polling. |
| **Send Messages** | Pesan channel biasa: laporan modlog, polling versus, dan postingan anime terjadwal. Balasan slash command tidak membutuhkannya, karena Discord mengirimnya dengan cara lain, tapi polling yang bisa divoting semua orang harus berupa pesan sungguhan. |
| **Send Messages in Threads** | Hal yang sama di dalam thread. Discord memisahkannya, jadi tanpa izin ini polling versus bekerja di text channel dan menolak di thread. |
| **Embed Links** | Laporan dan kartu itu embed. Tanpa ini Discord menerima pesannya dan membuang kartunya, yang persis kelihatan seperti bot tidak memposting apa-apa sama sekali. |
| **Read Message History** | `/purge` harus mengambil pesan yang akan ia hapus, polling versus yang tutup sesudah restart harus menemukan pesannya sendiri lagi, dan pesan yang diedit tapi tidak ada di cache harus diambil ulang sebelum automod bisa memindainya. |
| **Manage Messages** | Menghapus apa yang automod tangkap, dan penghapusan massal di balik `/purge`. |
| **Kick Members** | `/kick`, dan cuma `/kick`. |
| **Ban Members** | `/ban` dan `/unban`. Meng-unban juga berarti mencari ban-nya dulu, supaya bot bisa jujur bilang padamu waktu seseorang memang tidak sedang di-ban sejak awal. |
| **Timeout Members** | `/timeout` dan `/untimeout`, plus eskalasi automod waktu seseorang terus melanggar aturan yang sama. Discord menyebutnya Moderate Members di beberapa tempat dan Timeout Members di tempat lain; itu izin yang sama. |

Attach Files memang sengaja tidak ada. Kuis memang mengunggah ulang gambarnya
alih-alih meng-hotlink-nya, tapi unggahan itu menumpang pada balasan command-nya
sendiri, jadi Discord tidak meminta izin channel-nya. Memintanya juga cuma akan
jadi satu hal lagi yang harus kamu berikan, dan botnya tidak punya apa-apa untuk
dilakukan dengan izin itu.

## Botnya juga membaca teks pesan {#the-bot-also-reads-message-text}

Izin bukan keseluruhan ceritanya, dan bagian ini lebih penting daripada sebagian
besar tabel tadi. Rawnen meminta tiga gateway intent: dasar-dasar server, pesan
server, dan **message content**. Yang terakhir itu privileged, dan itulah yang
memungkinkan automod membaca teks pesan yang sebenarnya, bukan cuma tahu bahwa
ada pesan yang masuk. Tidak ada cara menangkap tautan phishing atau kata kasar
tanpa membacanya.

Apa yang tidak termasuk di situ layak dikatakan terus terang. Botnya tidak
meminta intent direct message, jadi ia tidak mendengarkan DM kamu, dan ia juga
tidak meminta intent server members — ia mencari seseorang waktu command
menyebut namanya, alih-alih menyimpan daftar langsung semua orang. Pesan yang
automod tangkap memang dikutip ke modlog kamu, dengan tautannya dinetralkan
supaya moderator yang capek tidak bisa mengkliknya jam 2 pagi.
[Kebijakan Privasi](/id/legal/privacy) membahas apa yang disimpan, meskipun itu
masih draf.

## Override channel tetap menang {#channel-overrides-still-win}

Memberikan kesembilan izin itu se-server tidak memaksa bot masuk ke setiap sudut.
Kalau kamu menolak akses Rawnen ke sebuah channel atau seluruh kategori, ia tidak
akan memoderasi atau memposting di sana, dan ia juga tidak akan mengeluh soal itu.

Di tempat command memang perlu memposting, ia mengecek dulu dan menyebutkan apa
yang kurang, alih-alih gagal diam-diam:

- `/modlog set` menolak channel kecuali bot bisa melihatnya, mengirim pesan,
  dan meng-embed tautan di sana, dan ia memberi tahu kamu mana dari ketiganya
  yang tidak ada.
- `/animeconfig channel` melakukan pengecekan yang sama, dan postingan
  terjadwal mengecek lagi sebelum memposting, karena izin bisa berubah sesudah
  penyiapan.
- Polling versus mengecek sebelum ia mencari apa pun, jadi kamu tidak memilih dua
  anime lewat dua menu cuma untuk diberi error izin di akhir.

Slash command tetap menjawab di channel tempat bot tidak bisa memposting, karena
balasan command tidak butuh Send Messages. Itulah kenapa channel yang terkunci
rapat masih bisa melakukan pencarian anime sementara ia menolak polling.

## Kalau kamu cuma memberikan sebagian setnya {#if-you-grant-only-part-of-the-set}

Itu hal yang masuk akal untuk dilakukan, dan botnya menurun mengikuti batas fitur
alih-alih rusak secara keseluruhan.

- **Anime dan manga saja:** View Channel, Send Messages, Send Messages in
  Threads, Embed Links, dan Read Message History sudah mencakup pencarian,
  discovery, watchlist, kuis, polling versus, dan postingan terjadwal. Buang
  empat izin moderasinya dan Rawnen tidak bisa meng-kick, mem-ban, men-timeout,
  atau menghapus apa pun. Automod akan tetap memindai dan melapor ke modlog,
  jadi matikan dengan `/modconfig automod toggle enabled:false` kalau kamu tidak
  mau laporannya.
- **Automod tanpa moderasi manual:** Manage Messages dan Timeout Members sudah
  cukup untuk filter dan eskalasinya. Kick dan Ban bisa tetap mati.
- **Laporan tapi tanpa penghapusan:** biarkan Manage Messages tetap diberikan
  untuk `/purge` dan atur `delete_offending:false` di threshold automod sebagai
  gantinya. Entri modlog-nya lalu mengatakan pesan itu dibiarkan karena
  pengaturan tersebut, yang merupakan fakta berbeda dari penghapusannya gagal.

## Siapa bisa menjalankan apa {#who-can-run-what}

Izin bot dan izinmu itu pertanyaan yang terpisah. Rawnen mengecek orang yang
menjalankan command setiap kali, dan ia tidak pernah menyembunyikan command dari
pilihan, jadi penolakan selalu kembali secara privat dengan alasannya.

**Konfigurasi cuma untuk admin.** `/modlog`, `/modconfig`, dan `/animeconfig`
butuh pemilik server atau Administrator. Moderator bisa memakai command
moderasi itu sendiri; mengubah siapa yang dihitung moderator, ke mana laporan
pergi, atau apa yang terposting sesuai jadwal tetap urusan admin.

**Command moderasi meminta izin Discord yang sepadan.** `/kick` mau Kick Members,
`/ban` dan `/unban` mau Ban Members, `/warn`, `/history`, `/timeout`, dan
`/untimeout` mau Timeout Members, dan `/purge` mau Manage Messages. Pemilik dan
Administrator lolos semuanya.

Ada satu jalan pintas, dan itu layak kamu pahami sebelum memakainya. Role
Moderator bawaan Discord sering tidak punya izin moderasi sama sekali, jadi admin
bisa mem-whitelist role dengan `/modconfig add role:@Moderator` alih-alih
mengedit izin Discord. **Role yang di-whitelist lolos setiap command moderasi,
bukan sebagiannya** — tidak ada cara mem-whitelist seseorang untuk warn tapi
tidak untuk ban. Kalau kamu butuh pembagian itu, pakai izin Discord sendiri dan
biarkan whitelist-nya kosong.

Dua penjaga berlaku apa pun cara seseorang masuk. Role tertinggi moderator harus
berada ketat di atas role sasarannya, jadi tidak ada yang memoderasi ke samping
atau ke atas, dan pemilik server serta bot itu sendiri tidak pernah jadi sasaran
yang sah.

Semua orang lain mendapat sisa botnya: pencarian anime dan manga, discovery,
musim dan jadwal, watchlist dan follow mereka sendiri, kuis, dan polling versus.
Jawaban-jawaban itu privat secara default, jadi pemakaian biasa tidak memenuhi
channel dengan pesan bot.
