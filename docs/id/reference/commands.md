---
title: "Referensi command"
description: "Setiap command, dihasilkan dari definisi bot itu sendiri."
---

::: warning Belum dihasilkan
Halaman ini placeholder. Referensinya akan dihasilkan dari definisi slash command
bot, dan pipeline itu belum dibangun, jadi memang sengaja tidak ada daftar command
tulisan tangan di sini yang bisa basi sementara itu.
:::

## Kenapa menghasilkannya {#why-generate-it}

Referensi command yang ditulis tangan itu akurat pada hari ia ditulis. Opsi diganti
namanya, command dihapus, dan docs-nya diam-diam jadi deskripsi bot yang tidak lagi
ada. Botnya sudah tahu command-nya sendiri, jadi referensinya seharusnya datang dari
sana.

## Cara kerjanya nanti {#how-it-will-work}

1. Skrip di repositori bot mengekspor `commands.json`: nama, deskripsi, opsi, izin
   yang dibutuhkan, dan kategori untuk setiap command.
2. GitHub Action mendorong file itu ke sini setiap kali branch `main` bot berubah.
   File-nya cuma memuat metadata command, jadi tidak ada yang privat menyeberang ke
   repositori publik ini.
3. Situs ini membangun halaman referensi dan sidebar-nya dari JSON itu.

## Menjaga bagian manusianya tetap manusia {#keeping-the-human-parts-human}

Discord membatasi deskripsi command jadi satu baris pendek, dan dokumentasi bagus
butuh lebih dari itu: contoh, peringatan, dan alasan command berperilaku seperti itu.
Jadi penjelasan yang lebih panjang tinggal di repositori ini, dikunci berdasarkan
nama command, dan digabungkan dengan data yang dihasilkan waktu build.

Pembagian itu memang intinya. Command baru muncul di referensi dengan sendirinya, dan
menghasilkan ulang datanya tidak pernah bisa menimpa contoh yang seseorang tulis
dengan tangan.

## TODO {#todo}

- Bangun skrip ekspornya dan Action-nya. Ini memang sengaja ditunda.
- Putuskan bentuk `commands.json` dan di mana suplemen manualnya tinggal.
- Satu halaman per command atau satu halaman per kategori, begitu hitungan command
  sungguhannya ada di depan kita.
