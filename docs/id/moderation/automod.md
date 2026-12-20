---
title: "Automod"
description: "Kata kasar, tautan phishing, spam mention, dan eskalasi."
---

Automod mengawasi pesan waktu pesan itu masuk dan waktu pesan itu diedit, jadi
mengedit pesan lama jadi tautan phishing tidak akan mengakalinya. Setiap aturan
dikonfigurasi per server, dan automod menyala secara default — tapi "menyala
secara default" tidak sama dengan "sudah disetel untuk server kamu", jadi layak
kamu baca apa yang default-nya sebenarnya lakukan sebelum anggota kamu yang
menemukannya untukmu.

Ada empat aturan: tautan phishing, mention berlebihan, kata kasar, dan spam pesan
mentah-mentah. Itu seluruh daftarnya. Automod tidak melihat lampiran atau gambar,
tidak peduli soal huruf kapital, pesan duplikat, emoji, undangan secara umum,
atau seberapa baru sebuah akun, dan ia tidak pernah mencoba menilai niat. Ia
menangkap pola di teks, dan sisa halaman ini membahas persis pola yang mana.

Waktu sebuah pesan melanggar aturan, tiga hal terjadi. Pesannya dihapus, kalau
penghapusan otomatis menyala (secara default memang menyala). Laporan pergi ke
[modlog](/id/moderation/modlog) kamu, dengan kode aturannya, channel-nya, apakah
penghapusannya berhasil, dan pesannya dikutip dalam bentuk yang dinetralkan. Lalu
pelanggarannya dicatat atas nama anggota itu, dan itulah yang
[eskalasi](#escalation) hitung belakangan. Satu pesan bisa melanggar beberapa
aturan sekaligus; itu tetap menghasilkan satu laporan dan satu catatan, dengan
semua kodenya terdaftar.

Satu hal yang automod *tidak* lakukan adalah memberi tahu anggotanya. Tidak ada DM
dan tidak ada peringatan publik untuk pelanggaran biasa — pesan mereka cuma hilang,
kalau memang hilang. Mereka baru mendengar dari bot kalau eskalasi pada akhirnya
men-timeout mereka. Kalau kamu lebih suka orang mempelajari aturannya daripada
menebak-nebaknya, taruh aturannya di tempat yang akan mereka lihat.

## Default-nya, dan cara mengubahnya {#the-defaults-and-changing-them}

| Pengaturan | Default bawaan | Yang bisa kamu atur |
| --- | --- | --- |
| Aktif | Menyala | Menyala atau mati, per server |
| Pesan per jendela spam (`max_messages`) | 5 | 1–100 |
| Jendela spam (`spam_window_ms`) | 5,000 ms | 1–3,600,000 ms (satu jam) |
| Mention per pesan (`max_mentions`) | 3 | 1–100 |
| Kata kasar yang dibutuhkan (`profanity_threshold`) | 1 | 1–100 |
| Hapus pesan pelanggarnya (`delete_offending`) | Menyala | Menyala atau mati |
| Pelanggaran sebelum timeout (`escalation_threshold`) | 3 | 1–1,000 |
| Jendela penghitungan eskalasi (`escalation_window_hours`) | 24 jam | 1–8,760 jam (satu tahun) |
| Timeout eskalasi (`escalation_timeout_minutes`) | 60 menit | 1–40,320 menit (maksimum 28 hari dari Discord) |

Itu nilai bawaannya. `/modconfig automod show` mencetak pengaturan yang
sebenarnya berlaku untuk server kamu dan menandai tiap pengaturan yang belum kamu
override dengan "(default)", jadi waktu keduanya tidak sepakat, percayai `show`.

Konfigurasi tinggal di bawah `/modconfig automod`, dan cuma pemilik server,
Administrator, dan role admin yang bot konfigurasi yang bisa memakainya — `show`
termasuk. Moderator bisa memoderasi; mengubah apa yang filternya lakukan tetap
urusan admin.

- `/modconfig automod toggle enabled:true|false` menyalakan atau mematikan
  semuanya untuk server ini. Tidak ada sakelar per aturan.
- `/modconfig automod thresholds` menerima opsi mana pun di tabel di atas. Kamu
  cuma memberikan yang mau kamu geser; sisanya mempertahankan nilainya. Tidak
  memberikan apa-apa tidak mengubah apa-apa, dan botnya mengatakan begitu.
- `/modconfig automod words` mengedit daftar kata kasar, yang dijelaskan di bawah.
- `/modconfig automod allow` mengecualikan channel atau role.
- `/modconfig automod reset` membersihkan setiap override untuk server itu,
  allowlist dan daftar kata kustomnya termasuk, lalu mengembalikan default-nya.

Perhatikan bahwa `delete_offending:false` mengubah automod jadi pelapor. Pesan
tetap di tempatnya, laporan dan catatan tetap menumpuk, dan eskalasi tetap
men-timeout orang. Itu bisa jadi cara yang masuk akal untuk mengawasi apa yang
*akan* filter tangkap sebelum kamu membiarkannya menghapus apa pun — ingat saja
timeout-nya sungguhan meskipun penghapusannya tidak.

## Siapa yang automod abaikan {#who-automod-ignores}

Automod cuma jalan di server, tidak pernah di DM, dan ia melewatkan beberapa
kelompok sepenuhnya. Pesan yang dilewatkan juga tidak dihitung ke jendela spam.

- **Bot.** Bot mana pun, bukan cuma Rawnen.
- **Siapa pun yang bisa memoderasi.** Itu pemilik server, Administrator, anggota
  dengan Kick Members, Ban Members, Moderate Members, atau Manage Messages, role
  admin yang bot konfigurasi, dan setiap role di whitelist moderator `/modconfig`.
  Ini lebih luas daripada yang biasanya orang harapkan: mem-whitelist role helper
  supaya ia bisa memakai `/warn` juga mengecualikan role itu dari filter phishing
  dan kata kasar. Whitelist-kan dengan mempertimbangkan itu.
- **Channel dan role di allowlist.** `/modconfig automod allow action:add|remove`
  menerima `channel`, `role`, atau keduanya sekaligus. Channel-nya bisa text,
  announcement, forum, voice, atau stage channel, atau thread. Meng-allowlist
  channel juga mencakup thread-nya, jadi kamu tidak harus mengecualikan setiap
  thread di bawah forum curhat satu per satu.

Tidak ada pengecualian untuk satu anggota, dan tidak ada cara mengecualikan
seseorang dari satu aturan tapi tidak dari aturan lainnya. Kalau satu orang butuh
diloloskan, beri mereka role dan allowlist-kan role-nya.

## Tautan phishing {#phishing-links}

Pengecekan tautan didasarkan pada host-nya, bukan pada apakah URL-nya cuma
kelihatan mencurigakan, karena banyak sekali situs sah yang punya path `/login`.
Pemindainya melihat URL `http://` dan `https://`, alamat `www.`, dan teks
berbentuk domain polos tanpa skema sama sekali — membuang `https://`-nya bukan
cara mengakalinya, dan `bit.ly/evil` polos tertangkap sama seperti URL lengkap.
Yang menentukan hasilnya adalah apa yang host-nya lakukan:

- **Pemendek URL dengan path.** Ada sebelas: `bit.ly`, `tinyurl.com`, `t.co`,
  `is.gd`, `shorturl.at`, `rb.gy`, `cutt.ly`, `rebrand.ly`, `tiny.cc`, `ow.ly`,
  dan `buff.ly`. Menyembunyikan tujuannya memang inti dari pemendek, jadi
  tujuannya tidak diberi keuntungan dari keraguan. Homepage polos tanpa apa pun
  sesudah garis miringnya tidak ditandai.
- **Brand yang mirip-mirip.** Host tidak resmi dengan Discord, Steam, Roblox, Epic
  Games, Riot Games, Minecraft, PayPal, Apple, Microsoft, Google, Amazon, Netflix,
  Binance, atau Coinbase di namanya — `discord-nitro…` dan kawan-kawannya. Domain
  asli brand-brand itu dan subdomainnya tidak diperlakukan sebagai yang mirip-mirip.
- **Typosquat.** Label domain yang cuma berjarak beberapa edit dari nama brand,
  sesudah penggantian angka yang biasa dilipat kembali jadi huruf, jadi
  `steamcommunlty.com` dan `disc0rd.com` tidak lolos.
- **Undangan Discord yang dinetralkan.** Undangan `discord.gg` polos itu normal dan
  tetap diizinkan. `discord[.]gg`, `hxxps://…`, dan ejaan lain yang orang pakai
  untuk menyelundupkan tautan melewati filter diperlakukan sebagai apa adanya.
- **Hostname umpan.** Kata umpan — free, gift, claim, prize, reward, promo, nitro,
  airdrop, giveaway, login, verify, win — di hostname atau path dari top-level
  domain yang mencurigakan (`.xyz`, `.top`, `.click`, `.pw`, `.tk`, `.cf`, `.gq`,
  `.ru`, `.kz`, `.zip`), atau dua kata itu atau lebih yang dijejalkan ke hostname
  itu sendiri di domain mana pun, seperti cara `free-gift…` dan `claim-reward…`
  dibuat.

Sisi sebaliknya adalah batas yang layak kamu tahu. Domain bermusuhan generik yang
tidak meniru brand, tidak memendekkan apa pun, dan tidak mengumpan siapa pun di
hostname-nya — `evil.com/login` polos, dengan atau tanpa skema — sengaja tidak
ditandai, karena path login itu hal biasa dan filter yang menghapusnya akan
menghapus tautan sah anggota kamu sepanjang hari. Hal yang sama berlaku untuk satu
kata umpan di path pada domain normal, atau situs `.xyz` yang cuma situs biasa.
Automod itu heuristik yang sempit, bukan layanan reputasi: ia tidak mengikuti
tautan, tidak berkonsultasi dengan blocklist, dan tidak akan menangkap domain
phishing segar yang tidak mirip apa pun. Juga tidak ada command untuk menambahkan
domain terblokirmu sendiri atau mengizinkan domain yang terus melanggar filter;
kalau tautan pemendek yang sah penting untuk server kamu, channel atau role di
allowlist adalah satu-satunya tuasnya.

## Spam mention {#mention-spam}

Pesan ditandai waktu mention-nya *melewati* `max_mentions`, jadi dengan default 3,
empat mention melanggarnya dan tiga tidak.

Hitungannya adalah kemunculan mention di teks pesan, bukan orang yang berbeda.
Mengulang orang yang sama dua puluh kali dihitung dua puluh, karena itu dua puluh
ping; mention pengguna, mention role, `@everyone`, dan `@here` semuanya menambah
total yang sama. Dua akibatnya layak kamu tahu. `@everyone` dihitung satu, berapa
pun banyak orang yang sebenarnya ia jangkau, jadi aturan ini bukan pengganti
mencabut izin Mention Everyone dari role yang seharusnya tidak memilikinya. Lalu
hitungannya membaca sintaksnya, jadi teks berbentuk mention tetap dihitung
meskipun ia tidak mem-ping siapa pun yang sungguhan.

## Kata kasar {#profanity}

Daftar bawaannya kecil — empat belas entri, kata umpatan dan slur bahasa Inggris
yang umum — dan itu cuma bahasa Inggris, dengan sengaja. Rawnen dibuat untuk
audiens internasional, dan daftar default yang mencoba mencakup setiap bahasa
kebanyakan akan menghasilkan false positive di bahasa yang ia salah tangani.
Server menambahkan katanya sendiri di atasnya, dan kata-kata itu cuma berlaku
untuk server tersebut.

Pencocokan bekerja pada kata utuh, dengan akhiran umum diizinkan, jadi akar kata
yang terdaftar tetap dihitung waktu seseorang menempelkan akhiran padanya.
Pencocokan kata utuh juga yang menjaga kata polos yang cuma mengandung substring
terdaftar tetap jauh dari masalah — masalah Scunthorpe yang klasik itu. Sebelum
dicocokkan, teksnya dilipat menembus akal-akalan yang biasa: aksen dan karakter
zero-width lepas, pemisah di antara huruf tunggal dan huruf yang diberi spasi satu
per satu disambung kembali jadi kata, huruf berulang runtuh, dan penggantian mirip-mirip
yang sudah dikenal dibatalkan. Angka dan tanda bintang bertindak sebagai wildcard
satu huruf, dan itulah yang menangkap leetspeak dan ejaan tersensor — dan,
sesekali, token polos dengan panjang sama yang angkanya ada di tempat yang salah.

Threshold-nya menghitung entri terdaftar yang *berbeda*, bukan kemunculannya.
Dengan default 1, perbedaan itu tidak penting. Naikkan ke 2 dan pesan yang
mengulang satu kata sepuluh kali tidak akan melanggar aturannya, sementara pesan
dengan dua kata terdaftar yang berbeda akan. Kalau yang kamu mau adalah "satu
umpatan tidak masalah, omelan panjang masalah", hitungan berbeda itu pendekatan
kasar terhadapnya, bukan yang persis.

### Daftar kata server kamu {#your-server-s-word-list}

`/modconfig automod words action:add|remove|reset` mengelola daftarnya, dengan
opsi `word` untuk add dan remove.

- Entri bisa berupa frasa, bukan cuma kata tunggal, dan frasa cocok waktu
  kata-katanya muncul berurutan. Frasa adalah alat yang tepat untuk hal-hal yang
  cuma jadi masalah dalam kombinasi.
- Bot menyimpan bentuk kanonis yang pencocoknya pakai — tanda baca nyasar dibuang,
  trik pemisah dilipat — jadi entri yang ia terima adalah entri yang benar-benar
  bisa cocok. Ia menolak apa pun dengan kurang dari dua huruf, karena entri satu
  huruf akan menandai setiap pesan yang memakainya, dan entri dibatasi 100 karakter.
- Pertama kali kamu menambahkan atau menghapus kata, server kamu mendapat salinan
  daftarnya sendiri, mulai dari default-nya. Kamu bisa menghapus entri default
  yang server kamu tidak mau, dan `action:reset` membuang salinannya lalu kembali
  ke default. `/modconfig automod show` memberi tahu kamu berapa banyak kata yang
  kamu punya dan apakah daftarnya default atau punyamu, meskipun ia tidak akan
  mencetak daftarnya sendiri.

Batas jujurnya di sini adalah alfabetnya. Pencocokan bekerja pada huruf Latin,
dengan aksen dilipat pergi, jadi kata dalam bahasa Jepang, Arab, Kiril, dan aksara
non-Latin lain tidak bisa ditambahkan dan tidak akan dicocokkan. Untuk server yang
membutuhkan itu, filter ini memang bukan alatnya.

## Spam pesan {#message-spam}

Aturan spam menyimpan jendela geser per anggota, per server: dengan default-nya,
pesan keenam di dalam lima detik mana pun melanggarnya. Jendelanya dipakai bersama
lintas channel, jadi menyebar pesan ke seluruh server tidak membantu, dan itu per
server, jadi perilaku seseorang di tempat lain tidak pernah dihitung melawan
mereka di server kamu.

Beberapa detail menentukan seperti apa rasanya dalam praktik:

- **Cuma pesan yang melanggar aturannya yang dihapus.** Lima sebelumnya tetap.
  Automod tidak kembali dan membersihkan ledakannya; untuk itulah
  [`/purge`](/id/moderation/manual-moderation) ada.
- **Sesudah spam mentah melanggar, penghitung anggota itu reset**, jadi mereka bisa
  bicara lagi alih-alih melanggar aturan di setiap pesan sampai jendelanya
  terkuras. Pelanggaran konten tidak me-reset penghitungnya — kalau tidak begitu,
  menyelingi pesan bersih dengan kata kasar akan menjaganya di nol selamanya.
- **Edit tidak dihitung.** Pesan yang diedit dipindai ulang untuk phishing, kata
  kasar, dan mention, tapi mengedit dengan cepat bukan spam.
- **Penghitung tinggal di memori.** Kalau botnya restart, setiap jendela mulai
  kosong. Catatan pelanggaran di balik eskalasi disimpan dengan benar, jadi restart
  memaafkan lima detik antusiasme, bukan sehari pelanggaran.

## Eskalasi {#escalation}

Pelanggaran berulang tidak cuma menghasilkan penghapusan yang sama selamanya. Waktu
catatan automod anggota di dalam jendela penghitungan mencapai
`escalation_threshold` — tiga dalam 24 jam, secara default — bot men-timeout
mereka selama `escalation_timeout_minutes`, memposting laporan timeout terpisah ke
modlog, mencatatnya di riwayat mereka, dan men-DM mereka dengan mengatakan berapa
banyak pelanggaran yang ia hitung dan kapan mereka bisa bicara lagi. Kalau DM
mereka tertutup, timeout-nya tetap berlaku; botnya cuma tidak bisa menjelaskan
dirinya.

Penghitungan mulai lagi sesudah tiap timeout otomatis, jadi pelanggaran dari
sebelumnya tidak langsung memicunya lagi, sementara rangkaian baru bereskalasi
lagi. Cuma catatan automod yang dihitung. Peringatan manual tidak ikut dihitung untuk
eskalasi, dan timeout manual tidak me-reset hitungannya — botnya tidak tahu apakah
timeout kamu soal perilaku yang sama atau hal lain sama sekali.

Eskalasi juga tahu kapan harus menahan tangannya, dan dalam kedua kasus ia
melakukannya diam-diam, tanpa apa pun di modlog yang mengatakan ia sempat
mempertimbangkan bertindak:

- Kalau anggotanya sudah punya timeout yang lebih panjang yang sedang jalan,
  eskalasi melewatkannya alih-alih memperpendek hukuman yang manusia pilih. Timeout
  tersisa yang sama atau lebih pendek diperpanjang ke panjang eskalasinya.
- Kalau Discord tidak membiarkan bot men-timeout anggotanya sama sekali — role
  tertinggi mereka setara dengan atau di atas role bot — eskalasi dilewatkan.
  Pelanggarannya tetap dihapus, dilaporkan, dan dicatat; cuma timeout-nya yang
  tidak terjadi.

Tidak ada sakelar yang mematikan eskalasi sementara filternya tetap menyala. Kalau
kamu tidak mau timeout otomatis, atur `escalation_threshold` lebih tinggi daripada
yang realistis akan siapa pun capai, dan sadari bahwa kamu membuatnya kecil
kemungkinannya, bukan mustahil.

## Membaca laporannya {#reading-the-reports}

Laporan automod membawa satu dari tiga kode: `phishing`, `mentions`, dan `spam`.
Yang terakhir itu bekerja ganda — kata kasar dan spam pesan mentah sama-sama
melapor sebagai `spam`, dan baris alasannya yang membedakannya, dengan menyebutkan
kata kasar yang kena atau hitungan pesannya. Laporannya juga mengatakan apa yang
terjadi pada pesannya, dan ia membedakan tiga kemungkinannya alih-alih menyalahkan
pengaturan yang salah: dihapus otomatis, dibiarkan karena penghapusan otomatis
mati, atau dibiarkan karena penghapusannya gagal, yang biasanya berarti botnya
kekurangan Manage Messages di channel itu. Pelanggaran yang tertangkap pada edit
mengatakan begitu, karena "dikirim jam 2 siang, tertangkap jam 9 malam"
membingungkan tanpa penjelasannya.

Pesan yang dikutip dipotong pada 400 karakter dan di-escape, jadi tautan phishing
yang tertangkap muncul sebagai teks alih-alih sebagai sesuatu yang moderator capek
bisa klik. Pesan lengkapnya tidak disimpan di mana pun lagi. Kalau 400 karakter
laporan itu tidak cukup untuk menilai kasus, itu semua yang akan kamu dapat —
terutama karena aslinya biasanya sudah dihapus.

Terakhir, automod tidak butuh modlog untuk jalan. Tanpa modlog ia tetap menghapus,
mencatat, dan bereskalasi; laporannya cuma tidak punya tempat tujuan. Itu cara
buruk mengoperasikan filter, karena kamu tidak akan tahu apa yang sudah ia tangkap.
[Siapkan modlog-nya dulu](/id/moderation/modlog).
