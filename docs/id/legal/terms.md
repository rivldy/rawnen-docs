---
title: "Ketentuan Layanan"
description: "Ketentuan untuk memakai Rawnen."
---

::: warning Draf — belum ketentuan yang selesai
Ini draf ketentuan yang ditulis dalam bahasa polos untuk bot gratis, bukan teks
hukum yang sudah ditinjau. Keputusan yang hanya bisa diambil pemilik bot — kontak,
yurisdiksi, apa yang terjadi saat akses ditarik — masih ditandai **TODO**. Sampai
itu beres, halaman ini tidak seharusnya ditautkan dari halaman aplikasi bot atau
diajukan untuk verifikasi Discord sebagai ketentuan yang selesai.
:::

Rawnen adalah bot Discord gratis yang membantu moderasi dan pencarian anime.
Dengan menambahkannya ke server atau memakai command-nya, kamu menyetujui ketentuan
ini. Kalau kamu tidak menyetujuinya, jalan keluarnya sederhana: jangan pakai botnya,
dan hapus dia dari server yang kamu jalankan.

::: info Catatan terjemahan
Kalau ada perbedaan antara versi ini dan versi bahasa Inggris, yang berlaku versi
bahasa Inggrisnya.
:::

## Aturan Discord duluan {#discord-s-rules-come-first}

Rawnen berjalan di Discord, jadi
[Ketentuan Layanan Discord](https://discord.com/terms) dan
[Pedoman Komunitas](https://discord.com/guidelines) berlaku untuk semua yang kamu
lakukan dengannya. Tak ada di sini yang memberimu izin melanggarnya, dan di tempat
ketentuan ini dan ketentuan Discord tidak sepakat, ketentuan Discord yang menang.
Kamu juga perlu memenuhi umur minimum Discord sendiri untuk punya akun sejak awal.

## Pemakaian yang bisa diterima {#acceptable-use}

Botnya adalah alat untuk menjalankan server dan mencari anime. Jangan pakai dia
untuk:

- **Melecehkan orang.** Command moderasi, aturan automod, ronde kuis, dan polling
  bukan cara untuk menyasar, mengintimidasi, atau mempermalukan seseorang, dan
  menuliskan caci maki ke dalam alasan moderasi tidak membuatnya jadi moderasi.
- **Menghindari aturan Discord atau aturan server.** Itu termasuk memakai bot untuk
  menyebar scam atau tautan phishing, untuk menyerbu atau men-spam server, atau
  untuk mengakali ban, timeout, atau filter yang orang lain setel.
- **Menyalahgunakan bot atau layanan di belakangnya.** Tidak boleh menghajar command
  untuk menghabiskan batas laju API anime bagi semua orang lain, tidak boleh
  mengotomatiskan interaksi dengan bot, tidak boleh mengujinya mencari cara membaca
  data server lain, dan tidak boleh mencoba merusak, membebani berlebihan, atau
  mendapatkan akses tak sah ke bot atau database-nya.
- **Memunculkan konten eksplisit di tempat dia tidak pantas.** Bot memfilter anime
  dan manga eksplisit keluar dari channel yang tidak age-restricted, dan dia menolak
  membagikan judul eksplisit ke dalamnya. Jangan mengakali filter itu, dan jangan
  memperlakukan filter yang meleset sebagai izin — kalau sesuatu yang eksplisit
  lolos, hapus dia dan laporkan.
- **Melanggar hukum**, atau memakai bot untuk membantu orang lain melakukannya.

## Servermu, keputusanmu {#your-server-your-calls}

Automod bertindak berdasarkan aturan yang admin server konfigurasi, dan command
moderasi melakukan apa yang orang yang menjalankannya perintahkan. Tanggung jawab
atas aturan dan keputusan itu tetap ada di staf servernya. Pemilik bot tidak
memoderasi servermu, tidak bisa membatalkan keputusan stafmu, dan bukan tempat
mengajukan banding atas ban — itu urusan antara kamu dan server yang mem-ban kamu.

Kalau kamu menjalankan server dengan Rawnen di dalamnya, beberapa hal jadi tanggung jawabmu
untuk membereskannya:

- **Beri tahu anggotamu botnya ada di situ dan apa yang dia lakukan**, terutama bahwa
  automod membaca pesan untuk memeriksanya terhadap aturanmu, dan bahwa pesan yang
  dia tindak dikutip di log moderasimu. [Kebijakan Privasi](/id/legal/privacy)
  menjelaskan persis apa yang disimpan.
- **Jaga log moderasinya tetap privat.** Dia berisi pesan yang dikutip dan alasan
  moderasi. Siapa yang bisa melihat channel itu pilihanmu dan tanggung jawabmu.
- **Berikan hanya izin yang fitur yang kamu pakai butuhkan**, dan berikan role
  moderator ke orang yang kamu percaya memegangnya. Siapa pun yang kamu whitelist
  bisa bertindak dengan izin bot, dalam batas yang Discord dan bot tegakkan.
- **Periksa setelan automod-mu terhadap komunitasmu sendiri.** Daftar kata kasar atau
  ambang spam yang pas untuk satu server bisa salah untuk yang lain, dan bot akan
  menegakkan aturan jelek dengan setia.

## Data anime dan manga milik sumbernya {#anime-and-manga-data-belongs-to-its-source}

Judul, sinopsis, skor, karya seni, ulasan, dan semua hal lain di kartu pencarian
datang dari MyAnimeList, disajikan lewat API Tenrai. Konten itu milik MyAnimeList dan
orang serta perusahaan yang menciptakannya; memakai Rawnen tidak memberimu hak apa
pun atasnya di luar melihatnya di Discord. Jangan pakai botnya sebagai cara mengeruk
atau menyebarkan ulang katalog itu dalam jumlah besar.

Datanya juga bisa salah, tidak lengkap, atau kedaluwarsa. Jadwal menjelaskan slot
mingguan, bukan rilis yang dijamin, skor bergerak, dan sinopsis ditulis orang.
Rawnen menunjukkan apa kata sumbernya dan meng-cache-nya sebentar, jadi koreksi di
sumbernya bisa butuh waktu untuk muncul. Jangan bersandar padanya untuk apa pun yang
lebih penting daripada memilih mau nonton apa.

## Ketersediaan, dan apa yang tidak dijanjikan {#availability-and-what-isn-t-promised}

Rawnen disediakan apa adanya dan gratis, oleh proyek kecil, tanpa jaminan uptime,
waktu respons, atau keberadaan yang berlanjut. Fitur bisa berubah atau hilang,
command bisa berganti nama, dan bot bisa offline untuk pemeliharaan atau tanpa alasan
yang diumumkan. Fitur anime bergantung pada layanan yang tidak proyek ini kendalikan;
saat dia mati atau sedang membatasi laju, judul yang di-cache mungkin tetap bekerja
dan sisanya tidak.

Itu juga berarti botnya bukan pengganti catatanmu sendiri. Riwayat moderasi,
watchlist, dan skor tinggal di satu database, dan tak ada janji bahwa mereka tak akan
pernah hilang, rusak, atau direset. Kalau sebuah server butuh jejak audit yang bisa
dia jadikan sandaran sesuatu, dia seharusnya menyimpan miliknya sendiri.

Sejauh hukum mengizinkan, pemilik bot tidak bertanggung jawab atas kerugian yang
timbul dari memakai Rawnen atau dari dia tidak tersedia — termasuk tindakan moderasi
yang staf server ambil atau yang aturan automod yang mereka konfigurasi ambil, pesan
yang dihapus purge atau filter, dan data yang ternyata salah atau hilang. Tak ada di
sini yang membatasi tanggung jawab yang tak bisa dibatasi hukum.

**TODO:** apakah pemiliknya mau bahasa garansi dan tanggung jawab yang lebih penuh
daripada versi polos di atas, dan tinjauan dari seseorang yang memenuhi syarat kalau
botnya tumbuh melewati proyek hobi.

## Data {#data}

Apa yang bot simpan, apa yang hanya dia baca, dan apa yang tak pernah dia kumpulkan
ada di [Kebijakan Privasi](/id/legal/privacy). Halaman itu bagian dari ketentuan ini,
dan dialah yang perlu dibaca sebelum kamu menambahkan botnya ke server yang berisi
orang lain.

## Mengakhiri akses {#ending-access}

Kamu bisa berhenti memakai Rawnen kapan pun dengan menghapusnya dari servermu.
Perhatikan bahwa penghapusan sendirian tidak menghapus data server yang tersimpan;
Kebijakan Privasi bilang apa yang tersisa dan, setelah TODO-nya beres, cara meminta
penghapusan.

Pemilik bot boleh membatasi atau menarik ketersediaan bot — ke sebuah server, ke
seorang pengguna, atau sepenuhnya — di tempat ketentuan ini sedang dilanggar, di
tempat Discord atau layanan sumber menuntutnya, atau di tempat menjalankan botnya
berhenti praktis.

**TODO:** alasan yang pemiliknya sebenarnya mau berkomitmen padanya, apakah
pemberitahuan diberikan duluan di tempat itu masuk akal, dan apakah ada banding.
Seperti tertulis di atas tak ada proses yang dijanjikan, yang jujur untuk bot gratis
tapi seharusnya jadi keputusan, bukan default.

## Kode botnya sendiri {#the-bot-s-own-code}

Sumber Rawnen membawa Lisensi ISC, yang mencakup menyalin dan menjalankan kodenya
sendiri. Ketentuan ini soal bot yang di-host, bukan kodenya: kalau kamu menjalankan
instance-mu sendiri, kamu operatornya, dan data, pengguna, serta kepatuhannya
terhadap aturan Discord jadi milikmu. Jangan tampilkan instance-mu sebagai bot resmi.

::: danger TODO — keputusan pemilik dibutuhkan sebelum ini jadi ketentuan sungguhan
- **Cara kontak** untuk pertanyaan, laporan penyalahgunaan, dan filter konten
  eksplisit yang meleset.
- **Yurisdiksi dan hukum yang berlaku**, kalau pemiliknya mau klausul sama sekali.
- **Tanggal berlaku**, dan cara perubahan ketentuan ini diumumkan — dan apakah terus
  memakai botnya setelah perubahan terhitung menyetujuinya.
- **Penarikan dan banding**, seperti dicatat di atas.
- Apakah ada **harapan dukungan** yang layak dinyatakan, meski bunyinya "sebisanya,
  tanpa tenggat".
:::

## Perubahan {#changes}

**TODO:** cara pembaruan akan diumumkan dan di mana tanggal versi saat ini akan
tinggal. Perubahan material tidak seharusnya diam-diam, terutama yang mana pun yang
memperluas apa yang bot simpan.
