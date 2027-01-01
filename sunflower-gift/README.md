# Sunflower Birthday Gift

## Struktur
    index.html        struktur halaman (puzzle dan kejutan dalam satu file, agar musik tidak ter-reset)
    css/style.css     warna, tata letak, animasi, tampilan responsif
    js/config.js      foto, caption, harapan, isi surat, musik
    js/script.js      puzzle, transisi, musik, galeri, dekorasi
    assets/images/    taruh foto di sini
    assets/music/     taruh song.mp3 di sini

## Menjalankan
1. Ekstrak ZIP.
2. Klik dua kali `index.html` (Chrome, Edge, Firefox, atau Safari).
Tanpa internet tetap jalan, hanya font diganti font bawaan.

## Foto puzzle
Simpan sebagai `assets/images/puzzle.jpg`. Foto persegi paling pas; selain itu dipotong di tengah.
Selama belum ada, gambar bunga matahari dipakai sebagai pengganti.

## Galeri
Simpan `photo1.jpg` sampai `photo4.jpg` di `assets/images/`. Untuk menambah, salin satu baris di `gallery` (config.js).
Caption permanen diubah di config.js. Edit langsung di halaman hanya tersimpan di browser tersebut.
Perhatikan huruf besar/kecil nama file (.jpg berbeda dengan .JPG saat online).

## Surat
Ubah `letter` di `js/config.js`. Satu teks dalam tanda kutip = satu paragraf.

## Musik
Simpan file mp3 "Can't Take My Eyes Off You" milikmu sebagai `assets/music/song.mp3`.
Browser umumnya memblokir autoplay; penerima cukup klik "Play Our Song".

## Hosting (agar bisa dibagikan lewat link)
Netlify: buka app.netlify.com/drop, masuk/daftar, lalu tarik folder `sunflower-gift`. Link langsung jadi.
GitHub Pages: buat repository, unggah isi folder, Settings > Pages > Deploy from branch > main.
Link bisa dibuka siapa saja yang memilikinya, jadi pilih foto dengan bijak.
