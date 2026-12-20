---
title: "Modlog"
description: "Tempat tindakan moderasi dicatat."
---

Modlog adalah channel yang kamu pilih, dan di situlah Rawnen mencatat tindakan
moderasi dan tangkapan automod. Itu hal pertama yang layak disiapkan, karena
setiap fitur moderasi lain jauh lebih sulit dipercaya tanpa catatan. Sebenarnya
botnya bersikeras soal itu: sampai server punya channel log yang bisa bot
temukan, [command moderasi manual](/id/moderation/manual-moderation) menolak
jalan sama sekali, `/history` termasuk. Tidak ada fallback ke system channel atau
ke mana pun command-nya kebetulan diketik, karena log yang diam-diam mendarat di
tempat publik lebih buruk daripada dipaksa memilih.

[Automod](/id/moderation/automod) adalah pengecualiannya, dan bukan pengecualian
yang nyaman. Tanpa modlog ia tetap menghapus pesan, mencatat pelanggaran, dan
men-timeout orang pada eskalasi; laporannya cuma tidak punya tempat tujuan. Atur
channel-nya sebelum kamu menyetel apa pun yang lain.

## Menyiapkannya {#setting-it-up}

`/modlog set channel:<channel>` mengarahkan log-nya ke text channel biasa di
server kamu. `/modlog show` mengatakan ke mana laporan saat ini pergi, dan
`/modlog clear` menghapus channel yang tersimpan. Cuma pemilik server,
Administrator, dan role admin yang bot konfigurasi yang bisa memakai semuanya,
dan balasannya privat untuk siapa pun yang menjalankan command-nya.

Waktu kamu mengatur channel-nya, bot mengecek View Channel, Send Messages, dan
Embed Links di muka dan menyebutkan mana yang kurang. Pengecekan itu ada karena
modlog yang diam-diam tidak bisa memposting lebih buruk daripada tidak ada modlog
sama sekali. Embed Links ada di daftar untuk alasan spesifik: tanpa itu Discord
menerima pesannya dan membuang kartunya, yang persis kelihatan seperti bot tidak
memposting apa-apa. Kalau bot tidak bisa memastikan izinnya sendiri di channel
itu, ia memperlakukan semuanya sebagai kurang alih-alih mengasumsikan akses yang
tidak bisa ia konfirmasi, dan tidak ada yang berubah sampai kamu memperbaiki
izinnya dan menjalankan command-nya lagi.

Jadikan channel-nya khusus staf. Entri menyebutkan anggota, mengutip alasan, dan
— untuk automod — mengutip sampai 400 karakter pesan yang tertangkap. Itu materi
yang moderator kamu butuhkan dan anggota kamu tidak setuju untuk dipajang. Botnya
tidak akan menegakkan pilihan itu untukmu; ia akan dengan senang hati mencatat ke
channel publik kalau admin mengarahkannya ke sana.

Kalau kamu membersihkan channel yang tersimpan, balasannya memberi tahu kamu apa
yang terjadi berikutnya. Entah channel fallback yang dikonfigurasi siapa pun yang
mengoperasikan bot mengambil alih, atau tidak ada log sama sekali dan command
moderasi berhenti jalan sampai seseorang menjalankan `/modlog set` lagi.
Membersihkan channel-nya tidak menghapus channel itu, entri lamanya, atau riwayat
anggota mana pun.

## Apa yang dicatat di log {#what-gets-logged}

Setiap tindakan yang bot ambil atau moderator ambil lewat bot:

- Peringatan, kick, ban, dan unban.
- Timeout, apa pun moderator yang mengaturnya atau eskalasi automod yang
  melakukannya. Eskalasi menghasilkan entrinya sendiri di samping laporan
  pelanggaran yang memicunya, jadi kamu bisa melihat pelanggaran terakhirnya sekaligus
  timeout yang ia sebabkan.
- Pengangkatan timeout — termasuk yang tidak menemukan timeout aktif untuk
  diangkat. Entrinya mengatakan yang mana.
- Purge yang menghapus sesuatu, dengan hitungan dan channel-nya.
- Pelanggaran automod, satu entri per pesan berapa pun banyak aturan yang ia
  langgar.

Apa yang tidak dicatat di log sama pentingnya waktu kamu membaca channel itu
sebagai catatan apa yang terjadi:

- **Apa pun yang dilakukan langsung di Discord.** Bot tidak mengawasi audit log,
  jadi ban klik kanan atau timeout dari daftar anggota tidak meninggalkan entri
  dan tidak ada riwayat. Ini lubang terbesar di catatannya, dan cuma kebiasaan
  tim kamu yang bisa menutupnya.
- **Aktivitas server secara umum.** Masuk, pergi, perubahan role dan nickname,
  edit channel, dan penghapusan serta edit pesan biasa tidak dicatat. Modlog
  Rawnen adalah log moderasi, bukan feed aktivitas.
- **Perubahan konfigurasi.** Command `/modconfig` atau `/modlog` siapa pun tidak
  muncul, jadi log-nya tidak akan memberi tahu kamu siapa yang mem-whitelist role
  atau melonggarkan threshold Selasa lalu.
- **Penolakan dan yang tidak melakukan apa-apa.** Penolakan izin, penolakan
  penjaga peringkat, pencarian riwayat, purge yang tidak menemukan apa-apa atau
  gagal, dan eskalasi yang bot lewatkan karena timeout lebih panjang sedang jalan
  atau Discord tidak membiarkannya bertindak — tidak ada di antaranya yang
  menghasilkan entri. Log-nya menunjukkan apa yang terjadi, bukan apa yang dicoba.

## Apa isi sebuah entri {#what-an-entry-contains}

Entri berbagi satu tata letak, karena log dibaca dengan dua cara: dipindai untuk
"apa yang terjadi malam ini", dan dicari untuk nama satu orang. Tindakan dan
ikonnya memimpin. Sasaran dan moderator duduk di field yang bisa kamu bandingkan
menuruni channel, masing-masing dengan mention di tempat yang masuk akal, username
yang selamat dari penggantian nama, dan ID-nya. Alasannya mendapat kutipannya
sendiri, atau mengatakan *No reason given*. Timestamp dan footer yang membawa
kedua ID menyelesaikannya, karena ID biasanya hal yang kamu salin keluar dari log.

Bagian detail membawa apa pun yang spesifik untuk tindakannya: total peringatan
yang berjalan, berapa hari pesan yang ikut pergi bersama ban, panjang timeout dan
kedaluwarsanya dalam zona waktu pembaca sendiri, jumlah pesan yang purge kirim
untuk dihapus dan dari mana. Purge se-channel menyebutkan sasarannya sebagai
"Channel-wide", karena ia memang tidak punya sasaran.

Entri automod punya Auto-Mod sebagai moderatornya, lalu kode aturannya,
channel-nya, dan apa yang terjadi pada pesannya — dihapus, dibiarkan karena
penghapusan otomatis mati, atau dibiarkan karena penghapusannya gagal. Tangkapan
pada pesan yang diedit mengatakan begitu. Pesannya sendiri dikutip, dipotong pada
400 karakter.

Entri log tidak mengubah konten berbahaya jadi tautan yang bisa diklik. URL
phishing yang automod tangkap ditampilkan sebagai teks, bukan sebagai sesuatu yang
moderator capek bisa klik jam 2 pagi, dan mention serta tautan bertopeng di dalam
teks kutipan di-escape supaya itu tidak bisa mem-ping siapa pun atau menyamarkan
alamat. Alasan dan username mendapat perlakuan yang sama; anggota yang namanya
mengandung `@everyone` tidak bisa memformat entri ban-nya sendiri. Alasan dipotong
pada 700 karakter di log, jadi alasan yang sangat panjang tidak akan ada di sana
secara lengkap.

## Log dan riwayat bukan hal yang sama {#the-log-and-the-history-aren-t-the-same-thing}

Layak menjaga keduanya terpisah, karena keduanya gagal dengan cara berbeda. Modlog
adalah channel penuh pesan. Riwayat di balik `/history` adalah catatan tersimpan
bot itu sendiri, yang ditulis untuk setiap tindakan apa pun laporannya mencapai
channel atau tidak. Menghapus entri log, atau seluruh channel-nya, tidak menghapus
riwayat siapa pun. Sama halnya, riwayat adalah catatan yang lebih tipis daripada
log: ia punya tindakan, tanggal, pelaku, dan alasannya, tapi bukan pesan automod
yang dikutip. Kalau kata-kata persis pesan yang tertangkap penting, entri modlog
adalah satu-satunya salinannya, dan cuma 400 karakter pertamanya.

Tidak ada command untuk mengedit atau menghapus kasus, mengekspor log, atau
mengisi balik entri yang tidak mendarat.

## Waktu channel-nya rusak {#when-the-channel-breaks}

Pengecekan izin di muka cuma terjadi waktu kamu mengatur channel-nya. Sesudah itu,
bot mengecek bahwa channel-nya masih ada dan masih text channel, dan itu saja.

- **Kalau channel-nya dihapus**, bot tidak bisa menemukannya lagi. Kecuali
  fallback yang dikonfigurasi operator ada, servernya kembali tidak punya log:
  command moderasi manual menolak jalan, sementara automod terus menghapus,
  mencatat, dan bereskalasi dengan laporannya tidak pergi ke mana-mana.
  Menjalankan `/modlog set` pada channel baru memperbaikinya. Entri lama tidak
  kembali.
- **Kalau bot kehilangan akses** — seseorang menghapus Send Messages, atau
  perubahan izin kategori mengambil channel-nya — channel-nya masih bisa
  ditemukan, jadi command moderasi terus jalan dan tindakan terus mendarat di
  riwayat anggota. Laporannya gagal di tempat yang tidak ada orang di Discord bisa
  lihat gagalnya. Bot tidak memperingatkan moderatornya, tidak mencoba lagi
  belakangan, dan tidak mengantrekan apa pun. Modlog yang jadi sepi layak dicek
  sebelum kamu menyimpulkan server kamu jadi sepi; `/modlog show` mengonfirmasi ke
  mana laporan seharusnya pergi, meskipun ia tidak akan memberi tahu kamu apakah
  bot masih bisa memposting di sana. Menjalankan ulang `/modlog set` pada channel
  yang sama akan memberi tahu, karena itu menjalankan pengecekan izinnya lagi.

Kasus kedua itulah yang perlu diingat. Pengecekan penyiapan dibuat untuk
menghentikan log rusak pada hari pertama, tapi tidak ada yang mengeceknya lagi
pada hari kesembilan puluh.
