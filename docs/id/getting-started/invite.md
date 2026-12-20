---
title: "Undang botnya"
description: "Tambahkan Rawnen ke server Discord kamu."
---

Rawnen itu satu bot yang mengerjakan dua hal sekaligus — moderasi server, plus
pencarian anime dan manga, pelacakan, dan game — jadi undangannya cuma satu
dan pengaturan per servernya juga cuma satu set. Semuanya jalan lewat slash
command; tidak ada prefix command yang harus diingat atau bisa bentrok dengan
bot lain.

::: info TODO — tautan undangan akan ditaruh di sini
Botnya belum publik, jadi belum ada tautan yang bisa ditempel dan halaman ini
tidak akan mengarangnya. Untuk mengisi bagian ini, Akbar perlu menambahkan URL
undangan OAuth2 dari Discord Developer Portal, yang dibuat dengan scope `bot`
dan `applications.commands` serta integer izin `1374389627910`. Integer itu
persis set izin yang terdaftar di [halaman izin](/id/getting-started/permissions),
tidak lebih — kalau portalnya menghasilkan angka yang berbeda, berarti
keduanya sudah tidak sinkron dan salah satunya salah.
:::

## Siapa yang bisa menambahkannya {#who-can-add-it}

Kamu perlu **Manage Server** di server tempat kamu mau menambahkan Rawnen.
Itu aturan Discord, bukan aturan botnya, dan itulah kenapa servernya tidak
muncul di pilihan undangan kalau kamu cuma moderator di sana.

Waktu Discord menampilkan daftar izinnya, daftar itu harus cocok baris demi
baris dengan [halaman izin](/id/getting-started/permissions). Administrator
tidak ada di sana. Rawnen tidak pernah minta Administrator, Manage Roles,
Manage Channels, atau Mention Everyone, karena tidak ada fitur di botnya yang
membutuhkan izin-izin itu.

## Satu hal yang perlu kamu tahu sebelum klik {#one-thing-to-know-before-you-click}

**Automod menyala secara default.** Begitu Rawnen masuk, ia langsung mulai
memindai pesan baru dan pesan yang diedit untuk mencari tautan phishing, kata
kasar, spam mention, dan spam pesan mentah-mentah, dan secara default ia
menghapus apa pun yang tertangkap. Orang yang bisa memoderasi server dikecualikan,
tapi anggota biasa tidak.

Itu default yang disengaja, bukan kelewatan, dan artinya penyiapan memang
bukan hal yang bisa kamu tunda sampai akhir pekan. Tanpa channel modlog,
laporannya tidak punya tempat tujuan, jadi pesan akan hilang tanpa catatan yang
bisa dibaca siapa pun. Siapkan modlog-nya langsung — cuma butuh satu command,
dan [penyiapan pertama](/id/getting-started/first-setup) memandunya langkah
demi langkah — atau, kalau kamu lebih suka lihat-lihat dulu, jalankan
`/modconfig automod toggle enabled:false` sebagai command pertamamu dan
nyalakan lagi waktu kamu siap.

Moderasi manual justru kebalikannya: command-command itu menolak jalan sama
sekali sampai modlog-nya ada, karena botnya tidak mau meng-kick atau mem-ban
siapa pun tanpa tempat untuk mencatatnya. Postingan anime terjadwal juga mati
sampai admin memilih channel dan menyalakan tiap fiturnya.

## Atur posisi role botnya {#position-the-bot-s-role}

Discord cuma mengizinkan bot bertindak terhadap orang yang role tertingginya
berada **di bawah** role bot itu sendiri. Kalau kamu membiarkan role Rawnen di
dasar daftar, kick, ban, timeout, dan eskalasi automod akan gagal terhadap
siapa pun yang role-nya di atasnya, padahal semuanya kelihatan beres di
pengaturan.

Seret role botnya ke atas role-role yang kamu harapkan ia moderasi, dan di
bawah role yang tidak perlu ia moderasi. Ia tidak perlu berada di paling atas,
dan menaruhnya di atas adminmu tidak memberi keuntungan apa-apa — Rawnen tidak
akan bertindak terhadap pemilik server atau terhadap dirinya sendiri, siapa
pun yang minta.

## Kalau command-nya tidak muncul {#if-commands-don-t-show-up}

- **Tunggu sebentar, lalu restart client kamu.** Discord menyimpan daftar
  command di cache, dan undangan baru tidak selalu langsung muncul di client
  yang sedang terbuka.
- **Cek channel-nya.** Channel tempat anggota tidak bisa memakai application
  command juga tidak akan menawarkan command Rawnen, meskipun botnya ada di
  server.
- **Pastikan botnya bisa melihat channel itu.** Override channel menang atas
  izin se-server, jadi kategori privat yang botnya tidak pernah ditambahkan ke
  dalamnya tetap tidak terlihat olehnya.
- **Jalankan `/ping`.** Ia menjawab secara privat dengan latensi gateway, yang
  memberi tahu kamu apakah botnya hidup dan seberapa jauh ia tertinggal dari
  Discord.

Kamu akan melihat semua command di pilihan, apa pun izinmu sendiri, termasuk
command moderasinya. Rawnen mengecek siapa kamu waktu command-nya jalan, bukan
menyembunyikan command per orang, jadi menjalankan command yang tidak boleh
kamu pakai cuma akan memberimu penolakan privat yang menyebutkan apa yang
kurang — itu tidak melakukan apa-apa, dan tidak ada orang lain yang melihatnya.

## Sesudah botnya masuk {#after-it-s-in}

Pergi ke [penyiapan pertama](/id/getting-started/first-setup). Urutannya agak
penting: modlog dulu, lalu automod, lalu channel anime kalau kamu mau.
