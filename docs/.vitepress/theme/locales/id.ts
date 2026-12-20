import type { LandingStrings } from './en'

export const id: LandingStrings = {
  hero: {
    eyebrow: 'Bot Discord · Moderasi + anime',
    line1: 'Tidak ada yang kena ban',
    line2: 'tanpa dicatat dulu.',
    sub: `Rawnen mengurus moderasi server sekaligus kebiasaan anime-nya, dalam satu bot. Automod mengutip apa yang ia tangkap dengan link yang sudah dinetralkan, penolakan menyebut izin apa yang kurang, dan penelusuran anime menjawab secara privat sampai kamu minta dibagikan.`,
    primary: 'Memulai',
    secondary: 'Cara kerja automod',
    note: `botnya belum publik, jadi belum ada tautan undangan yang bisa diklik`,
    alt: 'Pixel art warung pada malam hari: kios kayu yang terang menyajikan satu mangkuk mengepul, kucing tidur di meja, lentera, dan perlintasan kereta di belakangnya.',
  },
  stats: [
    { value: '4', label: `Aturan automod, dan itu daftar lengkapnya. Tidak ada filter caps, tidak ada tebak-tebakan niat.` },
    { value: '9', label: `Izin di undangan. Administrator bukan salah satunya, Manage Roles juga bukan.` },
    { value: '23', label: 'Slash command untuk moderasi, pencarian, tracking, dan game. Tidak ada prefix yang bisa bentrok.' },
    { value: '60', suffix: ' dtk', label: 'Satu ronde kuis. Cukup lama untuk membaca sinopsis, cukup singkat untuk tetap jadi game.' },
  ],
  temperament: {
    eyebrow: 'Tabiatnya',
    h2: 'Satu aturan menjelaskan sebagian besar sisanya.',
    sub: `Rawnen lebih memilih menolak dengan kata-kata yang jelas daripada bertindak di tempat yang tidak dilihat siapa pun.`,
    principles: [
      { label: 'Moderasi', html: `<strong>Tidak ada yang terjadi tanpa catatan.</strong> Command moderasi menolak jalan sebelum admin memilih channel modlog, karena log yang diam-diam mendarat di tempat publik lebih buruk daripada dipaksa memilih. Automod mengutip apa yang ia tangkap dengan link yang sudah dinetralkan, jadi moderator yang lelah pukul 2 pagi tidak bisa mengklik link phishing yang sedang dilaporkan. Dan kalau bot tidak bisa melakukan sesuatu, ia menyebut izin apa yang kurang, bukan gagal di tempat yang tidak terlihat siapa pun.` },
      { label: 'Anime & manga', html: `<strong>Naluri yang sama, diarahkan ke sebaliknya.</strong> Penelusuran dijawab secara privat, jadi channel tidak penuh dengan pencarian orang lain, dan <code>share:true</code> adalah cara sebuah hasil sampai ke semua orang dengan sengaja. Judul yang ambigu dapat menu, bukan tebakan, judul eksplisit mengikuti flag age-restricted Discord sendiri di channel itu, dan tidak ada postingan terjadwal yang jalan sebelum admin memilih channel dan menyalakannya.` },
    ],
  },
  features: {
    eyebrow: 'Isi botnya',
    h2: 'Dua pekerjaan, satu tata krama.',
    sub: `Setiap fitur di bawah ini didokumentasikan dari kode yang menjalankannya, termasuk bagian yang sengaja tidak ia lakukan.`,
    cards: [
      { cls: 'v-card--7 v-card--amber', eyebrow: 'Automod', h3: 'Edit pun ia baca.', p: `Link phishing, kata kasar, spam mention, dan spam pesan, dipindai saat pesan masuk dan lagi saat diedit — jadi mengubah pesan lama jadi link phishing tidak akan lolos. Fitur ini menyala secara default, dan itu persis alasan modlog layak dikerjakan duluan.`, codes: ['phishing', 'mentions', 'spam'], items: [`Tiga kode laporan untuk empat aturan — <code>spam</code> juga mencakup kata kasar, dan baris alasannya yang membedakan`, 'Ambang yang bisa kamu geser per server, dan daftar kata yang bisa kamu tambah di luar default bahasa Inggrisnya', 'Eskalasi yang mengubah tiga pelanggaran dalam sehari jadi timeout, dengan DM yang menjelaskan kenapa', `<code>delete_offending:false</code> mengubahnya jadi pelapor saja, kalau kamu lebih ingin mengamati dulu`], link: '/moderation/automod', linkText: 'Baca dokumentasi automod' },
      { cls: 'v-card--5 v-card--chili', eyebrow: 'Moderasi', h3: 'Satu riwayat, satu modlog.', p: `Warn, kick, ban, timeout, dan penghapusan massal, semuanya dicatat dalam bentuk yang sama supaya channel-nya bisa dipindai untuk “apa yang terjadi malam ini” dan dicari berdasarkan nama satu orang.`, items: [`Moderator tidak bisa menindak yang setara atau yang di atasnya`, 'Konfirmasi tetap privat; orang yang kena tindak dapat DM yang menjelaskannya', `Apa yang tidak dicatat juga didokumentasikan, termasuk lubang di audit log-nya`], link: '/moderation/manual-moderation', linkText: 'Moderasi manual' },
      { cls: 'v-card--5 v-card--anime', eyebrow: 'Pencarian', h3: 'Menu, bukan tebakan.', p: 'Cari anime, manga, karakter, orang, dan studio, lalu masuk lebih dalam ke episode, staf, entri terkait, ulasan, dan trailer. Kalau satu judul bisa berarti tiga hal, bot akan bertanya.', items: ['Hasil karakter menyebut karya yang membuat masing-masing dikenal', 'Serial yang sangat panjang menyebut di mana daftar episodenya berhenti, bukan berakhir diam-diam', 'Data dari MyAnimeList lewat Tenrai, dicantumkan di setiap kartu'], link: '/anime-manga/lookup', linkText: 'Pencarian' },
      { cls: 'v-card--7 v-card--schedule', eyebrow: 'Tracking & jadwal', h3: 'Tidak ada yang terposting sebelum kamu minta.', p: `Watchlist milikmu sendiri, musim dan jadwal tayang dengan hitung mundur di zona waktu pembacanya, plus tiga postingan terjadwal yang tetap mati sampai admin memilih channel dan menyalakan masing-masing secara terpisah.`, items: ['Notifikasi follow, rangkuman musim, dan anime hari ini', 'Satu postingan per judul per slot, di sebuah channel — bukan DM per follower', 'Jadwal dikelompokkan menurut hari tayang Jepang, kecuali kamu minta lain'], link: '/anime-manga/watchlist-and-alerts', linkText: 'Watchlist dan notifikasi' },
      { cls: 'v-card--6 v-card--quiz', eyebrow: 'Game', h3: 'Polling yang selamat dari restart.', p: `Kuis pilihan ganda dengan gambar yang diunggah ulang oleh bot sendiri, jadi gambarnya tidak hilang saat CDN sedang bermasalah, plus leaderboard server dan polling versus yang tetap menghitung melewati restart karena suaranya tinggal di database.`, items: [], link: '/anime-manga/quiz-versus', linkText: 'Kuis dan versus' },
      { cls: 'v-card--6 v-card--manga', eyebrow: 'Berbagi & konten eksplisit', h3: 'Default-nya privat.', p: `Eksplorasi hanya menjawab kamu, dan berbagi adalah keputusan yang kamu buat dengan <code>share:true</code>. Judul eksplisit mengikuti flag age-restricted Discord di channel tempat kamu bertanya — termasuk di daftar yang dibagikan, di mana orang lain yang menekan tombolnya dapat salinan privatnya sendiri.`, items: [], link: '/anime-manga/explicit-content', linkText: 'Cara berbagi bekerja' },
    ],
  },
  setup: {
    eyebrow: 'Langkah awal',
    h2: 'Penyiapannya singkat. Urutannya sedikit penting.',
    sub: `Automod mulai bekerja begitu bot bergabung, sementara moderasi manual menunggu modlog. Itu satu-satunya alasan modlog dikerjakan duluan, bukan nanti-nanti.`,
    steps: [
      { h3: 'Undang, lalu naikkan role-nya', html: `<a href="{p}/getting-started/invite">Undangannya</a> meminta sembilan izin, dan Administrator bukan salah satunya. <a href="{p}/getting-started/permissions">Izin</a> menjelaskan masing-masing, termasuk apa yang tetap jalan kalau kamu hanya memberi sebagian. Taruh role bot di atas role yang perlu ia tindak, atau Discord tidak akan membiarkannya menindak mereka.` },
      { h3: 'Beri ia tempat untuk menulis', html: `Buat channel khusus staf dan arahkan bot ke sana. Ia memeriksa View Channel, Send Messages, dan Embed Links selagi kamu masih di sana, lalu menyebut apa pun yang kurang.`, cmd: '/modlog set channel:#modlog' },
      { h3: 'Lalu sesuaikan', html: `<a href="{p}/getting-started/first-setup">Penyiapan pertama</a> membahas siapa yang dihitung moderator, default automod yang paling dulu diubah kebanyakan server, dan channel anime opsional. Kalau kamu lebih ingin melihat-lihat sebelum automod menghapus apa pun, itu juga satu command.`, cmd: '/modconfig automod show' },
    ],
  },
  next: {
    eyebrow: 'Lanjut ke mana',
    h2: 'Mulai dari pertanyaan yang kamu punya.',
    rows: [
      { q: 'Menyiapkan aturan?', a: `Automod membahas apa yang dilakukan tiap filter dan apa yang sengaja tidak ia lakukan, dan halaman modlog menunjukkan apa yang mendarat di catatan.`, link: '/moderation/automod' },
      { q: 'Di sini untuk anime?', a: 'Pencarian adalah titik masuk utamanya. Watchlist membahas tracking dan postingan terjadwal, dan konten eksplisit menjelaskan kenapa beberapa genre hanya muncul di channel age-restricted.', link: '/anime-manga/lookup' },
      { q: 'Siapa bisa menjalankan apa?', a: `Izin Discord sendiri membagi moderasi per command. Role yang masuk whitelist tidak — role itu lolos semuanya, termasuk ban, dan halamannya bilang begitu sebelum kamu memakainya.`, link: '/getting-started/permissions' },
      { q: 'Mau sintaks yang persis?', a: `Pemilih command Discord sendiri adalah sumber yang akurat untuk saat ini, karena alasan di panel di bawah. Panduannya memang menunjukkan command asli di tempat yang membutuhkannya.`, link: '/reference/commands' },
    ],
  },
  unfinished: {
    eyebrow: 'Sebelum mengandalkan semua ini',
    h2: 'Dua bagian dokumentasi ini belum selesai.',
    items: [
      { h3: 'Referensi command', html: `Masih <a href="{p}/reference/commands">placeholder</a>. Nantinya akan dibuat dari definisi command bot sendiri, bukan ditulis tangan, dan pipeline-nya belum dibangun, jadi di sini sengaja tidak ada daftar salinan tangan yang akan basi sementara itu.` },
      { h3: 'Halaman legal', html: `<a href="{p}/legal/privacy">Kebijakan privasi</a> dan <a href="{p}/legal/terms">ketentuan layanan</a> adalah draf yang fakta-faktanya sudah diisi, bukan teks legal yang selesai. Keduanya perlu ditinjau dengan benar sebelum bot diajukan untuk verifikasi Discord.` },
      { h3: 'Undangannya', html: `Tidak ada. Botnya belum publik, jadi <a href="{p}/getting-started/invite">halaman undangan</a> menjelaskan undangannya — scope-nya dan integer izinnya yang persis — bukan menautkan ke sesuatu yang tidak ada.` },
    ],
  },
  closing: {
    before: 'Mulai dari ', accent: 'modlog-nya.',
    p: `Itu satu command, dan itu bedanya bot yang bisa kamu audit dengan bot yang menghapus pesan ke kehampaan.`,
    primary: 'Penyiapan pertama', secondary: 'Seperti apa satu entri',
  },
  footer: {
    brand: 'Rawnen adalah bot Discord untuk moderasi server dan anime & manga. Dokumentasi ini ditulis dari kode yang menjalankannya.',
    credit: 'Data anime dan manga dari MyAnimeList lewat Tenrai.',
    status: 'Botnya belum publik.',
    github: 'Dokumentasi di GitHub',
  },
  mockup: {
    caption: 'Ilustrasi dua hal yang diposting Rawnen: laporan automod di channel modlog, dan kartu pencarian anime yang dibagikan ke sebuah channel.',
    channels: 'Channel teks',
    today1: 'Hari ini pukul 02.14', today2: 'Hari ini pukul 21.03',
    used: 'memakai',
    shareNote: `Privat secara default. Yang ini ada di sini karena mira memakai <code>share:true</code>.`,
  },
  notFound: { h1: 'Tidak ada yang dicatat di sini.', sub: 'Halaman tidak ditemukan. Tab bagian di atas masih jalan.', home: 'Kembali ke beranda', start: 'Memulai' },
}
