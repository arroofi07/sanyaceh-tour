# Sumber konten Sany Aceh Tour

Konten diimpor satu kali dari halaman publik https://sanyacehtour.com/ melalui scripts/scrape-source.mjs. Snapshot teks, URL, dan waktu pengambilan tersimpan di source-snapshot.json. Pemetaan aset asli dan lokal berada di src/lib/data/assets.json. Situs tidak melakukan scraping saat build maupun saat dikunjungi.

## Keputusan editorial
- Lima paket diambil dari tautan beranda. Metadata template "6 days", "Availability: 30", dan "Age: 12" tidak digunakan.
- Paket Takengon memakai judul 5H4M; URL sumber lama menyebut 6H5M. Tidak ada itinerary atau fasilitas spesifik pada halaman tersebut. Detail diarahkan ke konsultasi.
- Dua itinerary Sabang 4H3M dipertahankan sebagai alternatif. Itinerary diringkas per hari tanpa jam yang salah urut atau tanggal keberangkatan lama. Aktivitas laut berbayar tetap dicantumkan.
- Tarif tidak ditemukan pada halaman paket; harga, diskon, rating, dan kapasitas tidak direka. Teks ?Hubungi untuk harga? menggantikan harga contoh.
- Kontak dan alamat dari halaman contact; sosial dari beranda; profil dan motto dari about; layanan rental dari car-rental.
- Testimoni Cititours, nama staf contoh, klaim 20+ tahun, dan bagian template generik tidak dipindahkan.
- Tiga artikel ditulis sebagai ringkasan singkat dengan tautan artikel asli; tanggal menggunakan tanggal publikasi artikel, bukan tanggal pembaruan template.
- Foto galeri tanpa keterangan tempat spesifik diberi keterangan netral. Tidak mengidentifikasi orang dalam foto.

Jalankan ulang scraper secara eksplisit hanya untuk meninjau pembaruan sumber. Perubahan snapshot tidak otomatis menulis ulang data editorial tours.ts atau site.ts.


Optimalkan aset setelah scraping dengan `node scripts/optimize-source-images.mjs`. Gambar disajikan sebagai WebP lokal; ukuran dan URL asli dicatat dalam manifest.

## Verifikasi lokal

- `bun run check` untuk pemeriksaan Svelte dan TypeScript.
- `bun run build` untuk kompilasi serta pengemasan adapter Vercel. Pada Windows tanpa izin symlink, pengemasan Vercel dapat gagal dengan EPERM meskipun kompilasi aplikasi berhasil. Jalankan pengemasan pada lingkungan yang mendukung symlink.
- Jalankan dev server pada port 5173, lalu `bun run test:site`. Untuk browser terpasang di Windows, set `BROWSER_CHANNEL=msedge` atau `chrome`. Tes memeriksa halaman, gambar, filter, detail paket, 404, pesan WhatsApp tanpa mengirimnya, dan tampilan mobile. `SITE_URL` dapat diatur untuk server lain.
