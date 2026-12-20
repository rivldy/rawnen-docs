---
title: "Kuis dan versus"
description: "Kuis pilihan ganda dengan leaderboard server, dan polling adu langsung."
---

Dua ini adalah separuh sosial fitur anime. Browsing privat secara default, tapi
kuis yang tak bisa dilihat siapa pun bukan kuis dan polling butuh pemilih, jadi
ronde, pengungkapan jawaban, dan polling memang publik dengan sengaja.
Pertanyaan dan judulnya datang dari MyAnimeList lewat Tenrai; skor dan suaranya
milik bot sendiri.

## Kuis {#quiz}

`/quiz character` menunjukkan gambar sebuah karakter dan bertanya siapa itu.
`/quiz anime` memintamu menyebut sebuah anime, entah dari posternya atau dari
sinopsis yang petunjuk gamblangnya disensor — `mode` memilih yang mana, dan
mengosongkannya melempar koin, jadi channel yang cuma men-spam command-nya dapat
dua-duanya. Tidak ada setelan kesulitan dan tidak ada petunjuk. Empat opsinya sudah
jadi petunjuknya.

Satu ronde berjalan **60 detik**, yang cukup lama untuk membaca sinopsis dan
cukup singkat untuk terus bergerak. Semua orang di channel boleh menjawab
sekali, dan **ketukan pertama mengunci** — ketukan berikutnya tidak mengubah
apa-apa, dan bot memberi tahumu itu ketimbang diam-diam menelannya. Ketukan
setelah bel tidak terhitung meski pengungkapan jawabannya belum mendarat.

### Penilaian {#scoring}

Jawaban benar bernilai **100 poin pada detik ronde dibuka, turun dalam garis
lurus ke 50 pada bel**. Separuh nilainya untuk tahu jawabannya dan separuh untuk
tahu dengan cepat, yang juga sebabnya menunggu chat sepakat soal jawaban adalah
strategi kalah: konsensus makan kira-kira separuh poinnya. Jawaban salah dapat
skor 0 dan tetap terhitung jawaban, karena akurasi memecah seri dan dia harus
jujur.

Ketukanmu dapat konfirmasi privat yang tidak bilang apakah kamu benar. Memberi
tahu pemain cepat pertama "correct!" akan membiarkan dia menyerahkan jawabannya
ke seluruh channel, dan penghitung per-opsi saja akan mengubah rondenya jadi
mengikuti kerumunan. Saat pengungkapan, pesan privat yang sama itu berubah jadi
hasilmu sendiri — termasuk "you picked the wrong one" polos di tempat itu benar,
karena pengungkapan publiknya hanya menghitung yang meleset.

`/quiz leaderboard` menunjukkan klasemen server. Poin yang menentukan
peringkatnya, poin seri berbagi peringkat, dan akurasi hanya mengurutkan orang di
dalam satu seri. Skornya per server, bukan global: seseorang yang memanen poin di
server sepi berisi dua orang tidak seharusnya membawanya ke yang ramai.
Leaderboard-nya privat kecuali kamu memberi `share:true`, karena klasemen seru
dipamerkan sesekali dan cuma jadi kebisingan di sisa waktunya.

### Dari mana pertanyaannya datang {#where-questions-come-from}

Pertanyaannya diambil dari peringkat MyAnimeList yang di-cache, bukan dilempar
secara acak, jadi empat opsinya kira-kira sama terkenalnya satu sama lain sejak
dari konstruksinya. Ronde anime memakai serial TV, movie, dan serial web dengan
setidaknya **100,000 members** — di bawah itu, pertanyaannya berhenti bisa
dikenali — dan opsi salahnya dipilih berdasarkan tumpang tindih genre, tipe, dan
eranya, jadi mereka masuk akal, bukan pengisi. Ronde karakter butuh setidaknya
**1,000 favorites** dan gambar sungguhan.

Gambarnya diunduh dan diunggah ulang oleh bot ketimbang di-hotlink. Itu
kedengarannya seperti detail implementasi sampai kamu pernah melihat kuis yang
separuh gambarnya tidak termuat: hotlink berarti Discord mengambil gambarnya saat
render, dan saat itu gagal sesekali bot tidak pernah tahu itu terjadi. Gambar yang
tidak mau terunduh di sini membuat rondenya dapat pertanyaan lain saja.

Judul eksplisit mengikuti aturan channel yang biasa, jadi channel reguler dapat
pertanyaan reguler. Lihat
[konten eksplisit dan cara membagikannya](/id/anime-manga/explicit-content).

### Batas, dan apa yang restart lakukan {#limits-and-what-a-restart-does}

Satu ronde berjalan per channel sekali waktu, dan satu orang bisa memulai ronde
maksimal tiap **30 detik**. Batas channel-nya yang sungguhan; cooldown-nya hanya
menghentikan seseorang membuka kuis di setiap channel sekaligus, dan tiga puluh
detik tidak pernah menghalangi "again!" normal setelah pengungkapan. Ronde yang
tidak bisa bot bangun tidak menaruhmu di cooldown. Kuisnya butuh channel server —
skornya milik server, dan tidak ada versi DM yang jujur.

Satu ronde hidup di memori selama enam puluh detiknya, dan skornya baru sampai ke
database saat dia tutup, semuanya sekaligus. Restart di tengah ronde karena itu
menghilangkan ronde itu dengan bersih: tak ada yang dapat skor, termasuk orang yang
sudah menjawab, yang lebih adil daripada membayarkan separuh ronde yang
pengungkapannya tak dilihat siapa pun. Tombol sisa dari sebelum restart juga bukan
spinner mati — mengetuk satu membuatmu dapat penjelasan polos dan menghilangkan
tombolnya. Skor dari ronde yang sudah selesai tidak tersentuh sama sekali.

## Versus {#versus}

`/anime versus a:<title> b:<title>` mengadu dua anime secara langsung dan
membiarkan server memilih. `duration` memilih berapa lama pemilihannya tetap
terbuka: **1 jam, 6 jam, 24 jam (default-nya), atau 3 hari**.

Penyiapannya terjadi secara privat — menu ambiguitas tiap sisi, penolakan, "both
sides resolved to the same anime" — lalu pollingnya pergi ke channel sebagai
pesannya sendiri. Satu suara tiap orang, dan mengetuk sisi satunya sebelum
pollingnya tutup mengubah suaramu; bilangnya memperbarui diri untuk semua orang
seiring suara masuk. Selagi pemilihannya terbuka dua tombolnya terlihat identik,
karena tombol biru di samping yang abu-abu bukan polling, itu rekomendasi dengan
langkah tambahan.

Saat waktunya habis, pesannya berubah jadi hasil akhir dan tombolnya berhenti
bekerja. Seri diumumkan sebagai seri — bot tidak memecahkannya untukmu, jadi
selesaikan di chat. Polling yang tak dipilih siapa pun tidak dapat pemenang sama
sekali, karena 0–0 bukan seri yang didapat siapa pun.

### Polling selamat dari restart {#polls-survive-restarts}

Polling dan suara tinggal di database, judul dan skornya di-snapshot saat
pollingnya dibuat, dan penutupannya adalah job terjadwal yang bertanya apa yang
jatuh tempo. Polling yang jam tutupnya lewat selagi bot mati tutup pada
pemeriksaan pertama setelah startup, persis seperti yang jatuh tempo sedetik
lalu, dan outage API tidak bisa menghentikan polling tutup dengan hasilnya.
Tombol lama tetap bekerja melewati restart karena alasan yang sama. Kalau pesan
pollingnya dihapus di antaranya, pollingnya tetap tutup di database; cuma tak ada
lagi yang bisa diedit.

Ini pilihan kebalikan dari kuisnya, dan bedanya adalah durasi. Polling berjalan
berhari-hari, jadi restart yang membunuhnya akan jadi kehilangan sungguhan. Ronde
kuis berjalan semenit, dan bot biasanya mati lebih lama daripada itu.

### Izin dan batas {#permissions-and-caps}

Karena polling adalah pesan channel normal, bukan balasan command, bot butuh View
Channel, Send Messages, dan Embed Links di tempat kamu memulainya — thread
menukarnya dengan Send Messages in Threads. Slash command tetap menjawab di
channel tanpa itu, yang membuat ini gampang tersandung, jadi bot memeriksa dulu
dan menyebut apa yang kurang ketimbang membiarkanmu memilih lewat dua menu lalu
menyerahkan error izin. Admin bisa memberikannya, atau kamu bisa memulai
pollingnya di tempat lain yang bot bisa posting.

Satu orang boleh menjalankan maksimal **3 polling terbuka di satu channel**.
Batasnya menghitung baris di database, jadi restart tidak memberi siapa pun jatah
segar, dan polling yang gagal terposting tidak terhitung ke dalamnya. Polling
butuh channel server; tak ada yang bisa memilih di DM.
