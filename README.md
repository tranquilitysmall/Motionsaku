# MotionSaku

Aplikasi web sederhana untuk mengganti foto dan teks pada proyek motion, lalu mengekspornya menjadi video.

Dibuat oleh **Muhammad Hilmy** · Instagram [@hirumidev](https://www.instagram.com/hirumidev) · GitHub [HirumiSann](https://github.com/HirumiSann)

## Cara pakai

1. Buka `index.html` di Chrome atau Edge terbaru.
2. Tempel tautan proyek lalu tekan **Enter**, atau pilih **Pilih file XML**.
3. Ganti foto, ubah teks, sembunyikan, atau hapus elemen.
4. Tekan **Ekspor MP4**.

Proyek tersimpan otomatis sebagai draft di browser. Tekan lama sebuah draft untuk memilih lalu menghapusnya.

## Fitur

- Impor tautan dan file XML
- Ganti foto/video, ubah teks, sembunyikan, hapus
- Bar durasi dan tombol putar/jeda
- 13 tema (menu **Setting**)
- Tampilan responsif untuk Windows dan HP

## Menjalankan lewat server lokal (opsional)

```
python -m http.server 8080
```
Lalu buka `http://localhost:8080`.

## Struktur folder

```
index.html                     Kerangka halaman
css/motionsaku.css             Tata letak dan komponen
css/motionsaku-themes.css      Warna dan gaya tiap tema
js/motionsaku-app.js           Beranda, editor, setting
js/engine/motionsaku-engine.js Mesin impor, render, simpan, ekspor
js/engine/motionsaku-loader.js Pemuat data bawaan
js/engine/motionsaku-assets.js Data bawaan untuk efek
assets/                        Foto profil dan ikon
```

## Mengubah tampilan

- Profil dan tautan: bagian "Setting" di `js/motionsaku-app.js`
- Foto profil: ganti `assets/profil.jpg`
- Warna tema: `css/motionsaku-themes.css`

## Catatan

- Format hasil video mengikuti dukungan browser; Chrome/Edge mendukung MP4.
- Impor tautan memerlukan internet.
- Lisensi GPL-3.0-only, berbasis Open Motion (Hada45 dan kontributor).
- Ikon dari [Lucide](https://lucide.dev) (ISC).
