---
title: "Penyiapan pertama"
description: "Jalan terpendek dari undangan baru ke bot yang sudah melakukan sesuatu yang berguna."
---

Pengaturan itu per server, jadi mengonfigurasi Rawnen di satu tempat tidak
mengubah caranya berperilaku di tempat lain. Kamu harus jadi pemilik server atau
Administrator untuk semua yang ada di halaman ini, dan semuanya cuma butuh
beberapa menit.

Ingat, automod sudah jalan dengan default-nya. Justru itulah kenapa modlog datang
duluan: itu bedanya bot yang bisa kamu audit dan bot yang menghapus pesan ke
kehampaan.

## 1. Beri ia channel modlog {#_1-give-it-a-modlog-channel}

Buat text channel khusus staf, lalu arahkan botnya ke sana:

```
/modlog set channel:#modlog
```

Rawnen mengecek View Channel, Send Messages, dan Embed Links selagi kamu masih di
sana, dan menyebutkan mana yang kurang alih-alih menerima channel-nya lalu gagal
belakangan. Kalau ia menolak, perbaiki override channel untuk role botnya dan
jalankan command-nya lagi — tidak ada yang berubah sementara itu.

Sampai ini selesai, moderasi manual tidak akan jalan sama sekali. `/warn`,
`/kick`, `/ban`, `/timeout`, `/purge`, dan sisanya semuanya membalas bahwa tidak
ada channel log yang dikonfigurasi dan tidak ada tindakan yang diambil. Tidak ada
fallback ke system channel kamu, dan itu disengaja: bot yang menebak di mana
laporan ban seharusnya berada pada akhirnya akan menebak tempat yang publik.

`/modlog show` memberi tahu kamu ke mana laporan saat ini pergi, dan
`/modlog clear` menghapus channel yang tersimpan, yang membuat moderasi manual
kembali menolak. Lihat [modlog](/id/moderation/modlog) untuk melihat seperti apa
bentuk entrinya.

## 2. Putuskan siapa yang dihitung moderator {#_2-decide-who-counts-as-a-moderator}

Kalau moderator kamu sudah memegang izin Discord sendiri — Kick Members, Ban
Members, Timeout Members, Manage Messages — tidak ada yang perlu dilakukan di
sini. Tiap command meminta izin yang sepadan dengannya, jadi kamu bisa memberi
seseorang timeout dan warn tanpa memberinya ban.

Kalau role Moderator kamu jenis bawaan yang tidak punya izin moderasi apa pun,
whitelist-kan role-nya saja:

```
/modconfig add role:@Moderator
```

`/modconfig list` menampilkan whitelist saat ini,
`/modconfig remove role:@Moderator` melepas satu role, dan `/modconfig clear`
mengosongkannya. Tapi baca dulu peringatan di
[halaman izin](/id/getting-started/permissions#who-can-run-what): role yang
di-whitelist lolos setiap command moderasi, ban termasuk. Izin Discord sendiri
adalah satu-satunya cara membaginya.

Selagi kamu di sini, cek di mana role bot itu sendiri berada. Discord tidak akan
membiarkan Rawnen meng-kick, mem-ban, atau men-timeout siapa pun yang role
tertingginya setara dengan atau di atas role bot, dan eskalasi automod juga
melewatkan orang-orang itu.

## 3. Lihat automod sebelum ia mengejutkan siapa pun {#_3-look-at-automod-before-it-surprises-anyone}

Mulai dengan melihat apa yang sebenarnya berlaku di server kamu:

```
/modconfig automod show
```

Itu menampilkan pengaturan efektifnya, default termasuk, dan menandai nilai mana
yang server kamu sudah override. Secara bawaan, automod menghapus dan
melaporkan:

- **Tautan phishing dan yang mencurigakan** — pemendek URL, tautan yang
  dinetralkan, domain brand yang mirip-mirip, dan kata kunci umpan di domain
  yang mencurigakan. Undangan `discord.gg` biasa tidak masalah, begitu juga URL
  sah yang kebetulan mengandung "free".
- **Kata kasar**, dari daftar bahasa Inggris bawaan, yang mencocokkan kata utuh
  dan bisa melihat menembus spasi dan karakter yang mirip-mirip.
- **Spam mention**, waktu sebuah pesan me-mention lebih dari tiga sasaran.
- **Spam pesan**, waktu seseorang mengirim lebih dari lima pesan dalam lima detik.

Pesan yang diedit juga dipindai, jadi mengedit pesan lama jadi tautan phishing
tidak akan mengakalinya. Tiga pelanggaran dalam 24 jam bereskalasi jadi timeout
60 menit, dengan entri modlog dan DM ke orangnya yang menjelaskan kenapa. Orang
yang bisa memoderasi dikecualikan dari semuanya.

Default itu cocok untuk server kecil yang mau hal-hal yang jelas-jelas buruk
hilang. Hal yang paling sering server ubah duluan adalah daftar katanya dan batas
mention-nya.

**Bahasa kamu sendiri.** Daftar bawaannya cuma bahasa Inggris, karena daftar
default yang mencoba mencakup setiap bahasa kebanyakan cuma menghasilkan false
positive di bahasa yang ia salah tangani. Tambahkan kata dan frasa satu per satu;
itu cuma berlaku untuk server kamu, di atas daftar default-nya:

```
/modconfig automod words action:add word:kata kasar
/modconfig automod words action:remove word:goddamn
/modconfig automod words action:reset
```

Reset kembali ke default bahasa Inggris dan membuang tambahanmu, jadi itulah yang
perlu kamu hati-hati dengannya.

**Threshold.** Berikan cuma nilai yang mau kamu geser:

```
/modconfig automod thresholds max_mentions:5 escalation_timeout_minutes:15
```

Opsi lainnya adalah `max_messages`, `spam_window_ms`, `profanity_threshold`,
`escalation_threshold`, `escalation_window_hours`, dan `delete_offending`. Yang
terakhir itu layak kamu tahu: `delete_offending:false` mengubah automod jadi
pelapor alih-alih penegak, yang merupakan cara bagus menghabiskan minggu
pertamamu kalau kamu mau melihat apa yang tadinya akan ia tangkap sebelum ia
mulai menghapus apa pun.

**Pengecualian.** Channel curhat atau role tepercaya bisa berada di luar automod
sepenuhnya:

```
/modconfig automod allow action:add channel:#vent
/modconfig automod allow action:add role:@Regulars
```

Thread mewarisi pengecualian channel induknya. `/modconfig automod toggle
enabled:false` mematikan semuanya untuk server itu, dan
`/modconfig automod reset` membersihkan setiap override per server yang sudah
kamu buat.

Untuk mengujinya, jangan pakai akun admin kamu sendiri — kamu dikecualikan, jadi
tidak akan terjadi apa-apa dan kamu akan menyimpulkan filternya rusak. Pakai akun
biasa di channel sekali pakai, posting sesuatu dengan empat mention di dalamnya,
lalu perhatikan modlog-nya. [Automod](/id/moderation/automod) membahas apa yang
tiap filter sengaja tidak lakukan.

## 4. Opsional: channel anime {#_4-optional-an-anime-channel}

Tidak ada di sini yang menyala secara default, dan mengatur channel saja tidak
memulai postingan apa pun. Pencarian, watchlist, kuis, dan polling versus bekerja
apa pun kamu melakukan langkah ini atau tidak.

```
/animeconfig channel channel:#anime
/animeconfig timezone timezone:Asia/Jakarta
/animeconfig toggle feature:Follow notifications enabled:true
```

Channel-nya harus text atau announcement channel tempat bot bisa melihat,
mengirim, dan meng-embed. Apakah ia ditandai age-restricted juga penting, dan
botnya mengatakan begitu waktu kamu mengaturnya: judul eksplisit tetap di luar
channel biasa dan boleh muncul di channel age-restricted (dibatasi umur), dan
cuma di sana.

Zona waktu itu nama IANA — `Asia/Jakarta`, `Europe/London`, `America/New_York`,
atau `UTC`. Singkatan seperti WIB atau EST ditolak, karena itu tidak mengatakan
aturan daylight-saving mana yang kamu maksud.

Lalu nyalakan fitur yang benar-benar kamu mau, satu per satu:

- **Notifikasi follow** — satu postingan per judul yang di-follow waktu slot
  tayang mingguan Jepangnya tiba, dengan me-mention orang-orang yang
  mengikutinya. Anggota meng-follow acara sendiri dengan `/anime follow`, dan
  tidak ada yang di-DM.
- **Rangkuman musim (season digest)** — judul-judul musim baru yang paling banyak
  ditonton pada 1 Januari, 1 April, 1 Juli, dan 1 Oktober, atau dalam minggu
  berikutnya kalau botnya sempat mati. `/season digest` mempratinjaunya sebelum
  kamu memutuskan.
- **Anime hari ini** — satu pilihan dengan skor bagus per hari, tanpa mengulang
  yang baru-baru ini muncul. `/animeconfig daily-time hour:18 minute:30`
  menggeser kapan ia mendarat; kalau pilihan hari ini sudah terposting, waktu
  barunya mulai besok.

Digest dan postingan hariannya mengikuti zona waktu server kamu. Notifikasi
follow justru mengikuti slot tayang tiap acara, yang merupakan satu-satunya jam
yang masuk akal untuknya.

`/animeconfig show` mencetak seluruh konfigurasinya, termasuk peringatan kalau
botnya baru-baru ini tidak bisa memposting ke channel itu. `/animeconfig disable`
menghentikan setiap postingan terjadwal dan melupakan channel-nya sekaligus.
Lihat [watchlist dan notifikasi](/id/anime-manga/watchlist-and-alerts).

## Apa yang anggota kamu dapat tanpa penyiapan apa pun {#what-your-members-get-without-any-setup}

Pencarian anime dan manga, discovery, musim dan jadwal, watchlist pribadi, kuis,
dan polling versus semuanya bekerja sejak botnya masuk. Hasil penjelajahan dijawab
secara privat secara default, jadi channel tidak penuh dengan pencarian orang
lain; menambahkan `share:true` ke pencarian adalah cara seseorang memposting
hasil untuk semua orang. Hal-hal yang butuh penonton — ronde kuis, polling versus
— bersifat publik karena kalau tidak begitu tidak ada gunanya.

Kalau kamu mau satu command untuk dicoba sebelum mengumumkan apa pun,
`/quiz character` di channel yang sepi menunjukkan bentuknya lebih baik daripada
deskripsi mana pun.
