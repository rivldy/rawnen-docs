---
title: "Moderasi manual"
description: "Warn dan riwayat, timeout, dan penghapusan massal."
---

Command manual adalah yang moderator jalankan dengan sengaja — warn, timeout,
kick, ban, pembalikannya, penghapusan massal, dan riwayat yang mengikat semuanya.
Command-command itu menulis ke riwayat per server yang sama dengan yang
[automod](/id/moderation/automod) tulis, jadi catatan anggota tidak terbelah jadi
"hal yang bot tangkap" dan "hal yang orang putuskan" tergantung siapa yang bertanya.

Setiap command di halaman ini cuma untuk server, dan semuanya menolak jalan sampai
servernya punya [modlog](/id/moderation/modlog) yang bisa ia temukan. Itu
termasuk `/history`, yang cuma membaca. Moderasi tidak akan bertindak tanpa tempat
untuk mencatat apa yang ia lakukan, dan server baru disuruh menjalankan
`/modlog set` alih-alih botnya menebak-nebak channel.

## Siapa bisa menjalankan apa {#who-can-run-what}

Ada dua gerbang, dan moderator harus lolos keduanya.

Yang pertama bersifat umum: pemilik server, Administrator, siapa pun dengan Kick
Members, Ban Members, Moderate Members, atau Manage Messages, role admin yang bot
konfigurasi, dan role mana pun di whitelist moderator server. Yang kedua spesifik
untuk command-nya, dan di situlah izin Discord-nya benar-benar penting:

- `/warn`, `/timeout`, `/untimeout`, dan `/history` mau **Moderate Members**.
- `/kick` mau **Kick Members**. `/ban` dan `/unban` mau **Ban Members**.
- `/purge` mau **Manage Messages**.

Pemilik, Administrator, dan role admin yang dikonfigurasi lolos semuanya, begitu
juga siapa pun yang memegang role yang di-whitelist. Bagian terakhir itu layak
mendapat perhatian sejenak, karena whitelist itu semua-atau-tidak: tidak ada cara
mem-whitelist role untuk peringatan tapi tidak untuk ban. `/modconfig add role:<role>`
memberi role itu setiap command moderasi yang bot bisa lakukan, tanpa menyentuh izin
Discord sama sekali, yang persis membuatnya praktis untuk role Moderator bawaan
Discord — dan persis kenapa kamu seharusnya tidak memberikannya ke role helper
percobaan yang cuma kamu percaya dengan peringatan. `/modconfig list`,
`/modconfig remove role:<role>`, dan `/modconfig clear` mengelola daftarnya. Cuma
pemilik, Administrator, dan role admin yang dikonfigurasi yang bisa mengubahnya.

Peringkat role adalah batas lainnya, dan tidak ada whitelist yang meng-override-nya.
Untuk command yang menyasar anggota — warn, timeout, untimeout, kick, ban — role
tertinggimu harus berada ketat di atas role tertinggi sasarannya. Setara tidak cukup,
jadi moderator tidak bisa bertindak terhadap satu sama lain, dan tidak ada yang bisa
memoderasi dirinya sendiri. Pemilik server mengungguli semua orang apa pun kata
role-nya, sementara bot itu sendiri dan pemilik tidak pernah bisa jadi sasaran.
`/unban`, `/history`, dan `/purge` tidak melakukan pengecekan peringkat, karena dua
di antaranya bertindak terhadap orang yang mungkin tidak ada di server dan yang
ketiga bertindak terhadap pesan.

Posisi bot itu sendiri juga penting. Rawnen tidak mengecek duluan apakah Discord akan
membiarkannya meng-kick, mem-ban, atau men-timeout seseorang, jadi kalau role bot
berada di bawah role sasarannya, atau ia kekurangan izin di server itu, Discord
menolak dan moderatornya mendapat error privat generik alih-alih diagnosis. Jaga role
bot di atas role-role yang kamu harapkan ia moderasi dan ini kebanyakan tidak akan
muncul.

## Apa yang semua orang lihat {#what-everyone-sees}

Moderasi itu memang sengaja tenang. Konfirmasi, penolakan, dan error semuanya ephemeral —
cuma moderator yang menjalankan command-nya yang melihatnya. Tidak ada postingan
publik "X sudah di-warn", karena modlog sudah mencatatnya di tempat staf bisa
meninjaunya, dan channel-nya tidak meminta pengumuman yang mempermalukan.

Anggotanya justru mendapat DM, untuk setiap tindakan yang mengubah sesuatu kecuali
`/purge`. DM itu mengatakan apa yang terjadi, di server mana, alasannya kalau kamu
memberikannya, dan apa artinya dalam praktik — kapan mereka bisa bicara lagi, bahwa
kick bukan ban, bahwa mereka bisa masuk lagi dengan undangan. DM itu sengaja tidak
menyebutkan moderatornya. Log-nya tahu; anggotanya tidak butuh orang untuk diajak
berdebat, dan balasan ke bot tidak dibaca.

DM itu best-effort, dan ini bagian yang perlu jujur. Kalau anggotanya menutup DM, atau
mereka baru saja di-ban dan tidak lagi berbagi server dengan botnya, pemberitahuannya
tidak sampai — dan moderatornya tidak diberi tahu. Tindakannya tetap berdiri,
catatannya tetap mendarat, tapi "mereka sudah diberi tahu kenapa" adalah hal yang
tidak bisa kamu asumsikan dari pesan sukses. Kalau penjelasan benar-benar penting,
kirim sebelum kamu bertindak, atau lewat channel yang kamu tahu menjangkau mereka.

Alasan itu opsional di mana pun. Tinggalkan dan log-nya mengatakan *No reason given*
alih-alih mengarang sesuatu. Dirimu di masa depan, yang membaca riwayat tiga bulan
kemudian, tetap akan lebih suka kalimatnya.

## Warn dan riwayat {#warns-and-history}

`/warn member:<member> [reason:<text>]` mencatat peringatan, melaporkannya ke modlog
dengan total berjalannya, dan men-DM anggotanya. Warn dicatat, bukan cuma dikirim,
jadi riwayatnya masih ada waktu moderator berbeda menangani mereka bulan depan.

Tapi itu semua yang warn lakukan. Tidak ada aturan "tiga peringatan berarti timeout"
di mana pun di botnya, peringatan tidak ikut dihitung untuk eskalasi automod, dan peringatan
tidak pernah kedaluwarsa. Total yang bot laporkan adalah setiap peringatan yang pernah
anggota itu dapat di server kamu. Apa arti angka tertentu adalah kebijakanmu untuk
diputuskan dan urusanmu untuk ditegakkan dengan tangan.

`/history member:<user> [limit:1–25]` menampilkan kasus paling baru, sepuluh secara
default, yang terbaru duluan: nomor kasus, tindakan, tanggal, siapa yang melakukannya,
dan alasannya. Ia mencari orangnya sebagai user alih-alih anggota, jadi ia tetap
bekerja untuk orang yang sudah pergi atau di-ban, dan itu privat untuk siapa pun yang
menjalankannya.

Dua catatan membaca. Baris ringkasan di atas cuma menghitung kasus yang ada di layar,
jadi "3 warn · 1 kick" di bawah limit sepuluh adalah ringkasan sepuluh itu, bukan
seluruh catatan anggotanya — naikkan `limit` sebelum kamu menarik kesimpulan, dan
ketahui bahwa 25 adalah sejauh command itu pergi dalam sekali lihat. Nomor kasus datang
dari urutan catatan keseluruhan bot, jadi celah di antaranya tidak berarti kasus hilang
dari server kamu.

Purge se-channel tidak muncul di riwayat siapa pun, karena itu tidak menyasar siapa
pun. Purge yang ditujukan ke anggota memang muncul di riwayat mereka.

## Timeout {#timeouts}

`/timeout member:<member> duration:<choice> [reason:<text>]` menawarkan preset alih-alih
durasi bebas: `1m`, `5m`, `15m`, `1h`, `6h`, `1d`, atau `1w`. Kalau kamu butuh tiga
hari, kamu tidak akan mendapatkannya dari command ini — pakai timeout Discord sendiri,
dan terima bahwa botnya tidak akan punya catatan soal itu. (Eskalasi automod terpisah,
dan panjang timeout-nya bisa dikonfigurasi dalam menit.)

Menjalankan `/timeout` pada seseorang yang sudah di-timeout cuma mengganti timeout-nya
dengan yang baru. Tidak seperti eskalasi, command manual tidak akan menghentikanmu
memperpendek timeout lebih panjang yang rekanmu atur, jadi cek `/history` dulu kalau
kamu tidak yakin apa yang sudah jalan.

`/untimeout member:<member> [reason:<text>]` mengangkat timeout aktif. Menghapus timeout
yang sudah kedaluwarsa mendapat jawaban jujur yang mengatakan begitu, alih-alih pesan
sukses dan DM membingungkan ke anggotanya: bot membandingkan kedaluwarsanya dengan
sekarang, melewatkan panggilan Discord waktu tidak ada yang perlu diangkat, dan tidak
mengirimi mereka pesan. Ia memang tetap mencatat percobaannya ke modlog dan riwayat,
ditandai sebagai tidak menemukan timeout aktif. Artinya riwayat bisa mengandung
untimeout yang tidak mengubah apa-apa, yang layak kamu tahu sebelum membacanya sebagai
"staf membebaskan mereka lebih awal".

## Kick dan ban {#kicks-and-bans}

`/kick member:<member> [reason:<text>]` melakukan apa yang ia katakan. DM-nya
menunjukkan bahwa kick bukan ban dan mereka bisa masuk lagi dengan undangan, yang
menghemat pertanyaan lanjutanmu waktu DM-nya memang mendarat.

`/ban member:<member> [reason:<text>] [days:0–7]` mem-ban anggota saat ini dan, kalau
kamu minta, menghapus sampai tujuh hari pesan mereka bersama ban-nya. `days` default-nya
0, jadi pesan tetap kecuali kamu mengatakan sebaliknya. Batas di sini adalah batas
sungguhan:

- Sasarannya harus ada di server sekarang juga. Tidak ada ban-by-ID untuk seseorang
  yang sudah pergi, dan tidak ada hackban.
- Ban itu permanen sampai manusia mengangkatnya. Tidak ada ban sementara dan tidak ada
  yang menjadwalkan unban untuk belakangan.
- DM-nya keluar sesudah ban, jadi untuk anggota yang tidak berbagi server lain dengan
  botnya, DM itu bisa saja tidak sampai.

`/unban user:<user> [reason:<text>]` mengecek daftar ban server dulu dan memberi tahu
kamu terus terang kalau orangnya tidak ada di sana, alih-alih mengklaim jasa mengangkat
ban yang tidak ada. Waktu itu berhasil, anggotanya mendapat DM yang mengatakan mereka
bisa masuk lagi dengan undangan — lagi-lagi, kalau DM itu bisa menjangkau mereka.

## Penghapusan massal {#bulk-deletion}

`/purge amount:1–100 [member:<user>] [reason:<text>]` menghapus pesan baru-baru ini di
channel tempat kamu menjalankannya. Purge menghapus jumlah pesan yang terbatas, dan
batas itu berlaku apa pun kamu menyasar anggota tertentu atau tidak:
`amount:5 member:@someone` menghapus paling banyak lima pesan mereka, bukan setiap pesan
mereka yang bot bisa temukan.

Yang bot sebenarnya lihat adalah seratus pesan terakhir di channel. Ia menyaringnya ke
anggota yang kamu sebutkan, kalau kamu menyebutkannya, dan ke pesan dari tujuh hari
terakhir, lalu mengambil kecocokan paling baru sampai jumlahmu. Jadi purge di channel
ramai tidak bisa menjangkau pesan yang lebih dari seratus pesan ke belakang, sebaru apa
pun itu, dan ia tidak akan menyentuh apa pun yang lebih tua dari seminggu meskipun
Discord sendiri mengizinkan penghapusan massal sampai dua minggu. Pesan yang lebih tua
harus pergi satu per satu, di Discord.

Purge cuma bekerja di text channel biasa. Thread, postingan forum, dan chat voice
channel mendapat penolakan, yang layak kamu tahu sebelum kamu pergi mencari command-nya
di thread yang sudah kacau.

Hitungan di balasan dan modlog datang dari apa yang panggilan hapusnya kembalikan, bukan
dari apa yang kamu minta, dan botnya mengakuinya waktu itu lebih sedikit daripada
jumlahmu. Tapi jelaskan pada dirimu apa yang angka itu bisa dan tidak bisa buktikan.
Endpoint bulk-delete Discord menjawab tanpa body, jadi hitungannya adalah jumlah pesan
yang dikirim untuk dihapus sesudah apa pun yang terlalu tua disaring keluar. Pesan yang
orang lain hapus sesaat sebelumnya tidak bisa dibedakan dari yang bot hapus. Itu hitungan
paling jujur yang tersedia; itu bukan tanda terima.

Kalau tidak ada yang memenuhi syarat, atau Discord menolak batch-nya — biasanya karena
botnya kekurangan Manage Messages di channel itu — moderatornya mendapat penjelasan
privat dan tidak ada yang pergi ke modlog. Cuma purge yang menghapus sesuatu yang dicatat
di log dan riwayat, dan tidak ada yang mendapat DM soal itu.

## Apa yang tidak ada di sini {#what-s-not-here}

Lebih mudah merencanakan penyiapan moderasi waktu celahnya dinyatakan. Rawnen tidak punya
ban sementara, tidak ada ban by ID, tidak ada mute role, tidak ada catatan atau komentar
pada anggota, tidak ada cara mengedit atau menghapus kasus sesudah itu dicatat, tidak ada
alur banding, dan tidak ada command slowmode atau lockdown. Ia juga tidak mengawasi audit
log Discord, jadi apa pun yang staf kamu lakukan langsung di client Discord — ban klik
kanan, timeout dari daftar anggota — tidak akan muncul di modlog atau riwayat siapa pun.
Kalau riwayat akan jadi sumber kebenaranmu, timnya harus benar-benar memakai botnya.
