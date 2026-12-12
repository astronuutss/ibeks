# Portfolio Muhamad Ibnu Wijaya

Website personal portfolio dengan konsep **Creative Gradient**, dibuat untuk Project Ujian Akhir Semester (UAS).
Dibangun hanya dengan **HTML5, CSS3, dan Vanilla JavaScript**, tanpa framework dan tanpa server, sehingga bisa langsung dibuka di browser dan dipublikasikan gratis lewat **GitHub Pages**.

---

## Daftar Isi

1. [Fitur](#fitur)
2. [Struktur File](#struktur-file)
3. [Menjalankan Project di VS Code](#1-menjalankan-project-di-vs-code)
4. [Mengganti Foto Profil](#2-mengganti-foto-profil)
5. [Mengganti Informasi Pribadi](#3-mengganti-informasi-pribadi)
6. [Menambahkan Project](#4-menambahkan-project)
7. [Upload ke GitHub](#5-upload-ke-github)
8. [Mengaktifkan GitHub Pages](#6-mengaktifkan-github-pages)
9. [Memeriksa Hasil Deployment](#7-memeriksa-hasil-deployment)
10. [Pertanyaan Umum](#pertanyaan-umum)

---

## Fitur

| Fitur | Keterangan |
| --- | --- |
| Navbar sticky | Tetap di atas saat di-scroll, berubah menjadi latar kaca (glass) |
| Smooth scrolling | Klik menu akan menggulir halus ke section tujuan |
| Active navigation indicator | Menu otomatis menandai section yang sedang dilihat |
| Hamburger menu | Menu ringkas untuk smartphone dan tablet |
| Dark / light mode | Tombol matahari/bulan di navbar, pilihan tersimpan di browser |
| Scroll reveal | Konten muncul perlahan saat di-scroll |
| Hover animation | Efek halus pada tombol, kartu skill, kartu project, dan kontak |
| Back to top | Tombol melayang di kanan bawah + tautan di footer |
| Validasi form | Nama, email, dan pesan dicek sebelum dikirim |
| Loading animation | Logo MIW ringan saat halaman pertama dibuka |
| Custom scrollbar | Scrollbar bergradasi ungu-biru-pink |
| Fallback gambar | Bila file gambar hilang, otomatis muncul placeholder gradient |
| Copyright otomatis | Tahun di footer mengikuti tahun berjalan |
| SEO dasar | Title, meta description, Open Graph, dan favicon |
| Responsif | Optimal di desktop, laptop, tablet, dan smartphone |

> **Catatan form kontak:** GitHub Pages hanya menyajikan file statis (tanpa server), jadi tombol **Kirim Pesan** membuka aplikasi email pengunjung dengan pesan yang sudah terisi (metode `mailto`). Pesan baru benar-benar terkirim setelah pengunjung menekan tombol kirim di aplikasi emailnya. Website tidak pernah menampilkan "pesan berhasil terkirim" karena hal itu tidak bisa dipastikan.

---

## Struktur File

```
portfolio-muhamad-ibnu/
├── index.html        → struktur & isi halaman (teks, link, data pribadi)
├── style.css         → seluruh tampilan (warna, layout, animasi, responsif)
├── script.js         → seluruh interaksi (menu, tema, form, animasi scroll)
├── assets/
│   ├── profile.jpg   → foto profil (saat ini placeholder)
│   ├── project-1.jpg → thumbnail project 1
│   ├── project-2.jpg → thumbnail project 2 (placeholder)
│   └── project-3.jpg → thumbnail project 3 (placeholder)
└── README.md         → panduan ini
```

Semua bagian yang perlu Anda isi di `index.html` ditandai dengan:
- Teks dalam kurung siku, misalnya `[Nama Kampus]`, `[Tahun Masuk]`
- Kata `USERNAME` pada link media sosial dan project
- Alamat `emailanda@example.com`
- Komentar HTML `<!-- EDIT: ... -->`

Selama link masih berisi `USERNAME` atau `example.com`, website akan menampilkan notifikasi "Tautan ini masih placeholder" saat diklik, jadi tidak ada link yang rusak.

---

## 1. Menjalankan Project di VS Code

1. Install **Visual Studio Code** dari https://code.visualstudio.com
2. Ekstrak file ZIP project ini, lalu buka VS Code.
3. Klik **File → Open Folder...** dan pilih folder `portfolio-muhamad-ibnu`.
4. Buka panel **Extensions** (ikon kotak di sidebar kiri atau `Ctrl+Shift+X`), cari **Live Server** (oleh Ritwick Dey), lalu klik **Install**.
5. Buka file `index.html`, klik kanan di area kode, lalu pilih **Open with Live Server**.
6. Browser akan terbuka di alamat seperti `http://127.0.0.1:5500/index.html`. Setiap kali file disimpan (`Ctrl+S`), halaman otomatis diperbarui.

> Tanpa Live Server pun bisa: klik dua kali `index.html` di File Explorer. Live Server hanya membuat proses edit lebih nyaman.

Untuk melihat tampilan smartphone: di browser tekan `F12`, lalu klik ikon **Toggle device toolbar** (`Ctrl+Shift+M`) dan pilih perangkat, misalnya iPhone atau Galaxy.

---

## 2. Mengganti Foto Profil

1. Siapkan foto Anda dalam format **JPG**. Rasio yang paling pas adalah **4:5 (potret)**, misalnya 800 × 1000 piksel.
2. Ganti nama file foto Anda menjadi **`profile.jpg`** (huruf kecil semua).
3. Salin ke folder `assets/` dan timpa (replace) file lama.
4. Simpan, lalu refresh browser. Jika foto lama masih muncul, tekan `Ctrl+F5`.

Tips:
- Kompres foto agar website cepat dibuka, idealnya di bawah 300 KB (bisa pakai https://squoosh.app).
- Jika ingin memakai format lain (misalnya `.png`), ubah juga `src="assets/profile.jpg"` di `index.html` (ada 2 tempat: bagian Hero dan Tentang Saya).
- Nama file di GitHub Pages **peka huruf besar/kecil**: `Profile.JPG` berbeda dengan `profile.jpg`.

---

## 3. Mengganti Informasi Pribadi

Buka `index.html` di VS Code. Cara tercepat adalah memakai **Find & Replace** (`Ctrl+H`):

| Cari | Ganti dengan | Lokasi |
| --- | --- | --- |
| `emailanda@example.com` | Email Anda | Kontak, footer, dan `data-recipient` pada form |
| `USERNAME` | Username Anda | Link Instagram, GitHub, LinkedIn, dan link project |

> Jika username Instagram, GitHub, dan LinkedIn Anda berbeda, jangan gunakan **Replace All**. Ganti satu per satu sesuai platformnya.

Lalu ganti teks dalam kurung siku per bagian:

**Tentang Saya** (cari komentar `<!-- EDIT: deskripsi perkenalan -->`)
- `[Program Studi]`, `[Nama Kampus]`, `[Kota, Provinsi]`
- Paragraf kedua yang diawali `[Ceritakan lebih banyak...]`
- Daftar minat (`<li class="chip">`) dan tujuan pengembangan diri (`<ul class="goals">`)

**Keahlian**
- Setiap skill ada di dalam `<li class="skill-item">`. Ubah nama di `skill-item__name` dan deskripsi di `skill-item__desc`.
- Ikon diambil dari Font Awesome: cari ikon di https://fontawesome.com/search?o=r&m=free, lalu ganti class-nya, misalnya `fa-brands fa-python` untuk Python.

**Pendidikan** (cari komentar `<!-- EDIT: isi data pendidikan Anda -->`)
- `[Tahun Masuk]`, `[Tahun Lulus]`, `[Nama Perguruan Tinggi]`, `[S1 / D3 / D4]`, `[Nama Program Studi]`, dan data sekolah.
- Untuk menambah riwayat, salin satu blok `<li class="timeline__item ...">...</li>`. Class `is-current` hanya dipakai untuk pendidikan yang sedang berjalan.

**SEO** (bagian `<head>`)
- Sesuaikan `<meta name="description">` bila perlu.
- Setelah website online, hapus tanda komentar pada baris `og:url`, `og:image`, dan `canonical`, lalu ganti `USERNAME`.

**Warna tema** (opsional): ubah nilai `--violet`, `--blue`, `--pink`, dan `--grad` di bagian atas `style.css`.

---

## 4. Menambahkan Project

1. Siapkan screenshot project dengan rasio **16:10** (misalnya 1200 × 750 piksel). Simpan di `assets/`, misalnya `project-4.jpg`.
2. Di `index.html`, cari komentar `<!-- PROJECT 1 -->`, lalu salin satu blok lengkap mulai dari `<article class="project-card ...">` sampai `</article>`.
3. Tempel di bawah kartu project terakhir (masih di dalam `<div class="projects__grid">`).
4. Ubah isinya:

```html
<article class="project-card reveal">
  <div class="project-card__thumb media">
    <img src="assets/project-4.jpg" alt="Tampilan aplikasi kasir sederhana" width="1200" height="750" loading="lazy" data-fallback>
    <div class="img-fallback img-fallback--project" aria-hidden="true"><i class="fa-regular fa-image"></i><span>Project 4</span></div>
  </div>
  <div class="project-card__body">
    <h3 class="project-card__title">Nama Project Anda</h3>
    <p class="project-card__desc">Deskripsi singkat project.</p>
    <ul class="tags" aria-label="Teknologi yang digunakan">
      <li class="tag">HTML</li>
      <li class="tag">CSS</li>
    </ul>
    <div class="project-card__actions">
      <a href="https://username-anda.github.io/nama-repo/" class="btn btn--sm btn--primary" target="_blank" rel="noopener noreferrer">
        Lihat Demo <i class="fa-solid fa-arrow-up-right-from-square" aria-hidden="true"></i>
      </a>
      <a href="https://github.com/username-anda/nama-repo" class="btn btn--sm btn--ghost" target="_blank" rel="noopener noreferrer">
        <i class="fa-brands fa-github" aria-hidden="true"></i> Source Code
      </a>
    </div>
  </div>
</article>
```

5. Pada project 2 dan 3 yang sudah diganti dengan karya asli, hapus baris `<span class="project-card__badge">Placeholder</span>`.
6. Untuk Project 1 (website portfolio ini), setelah online Anda bisa mengganti `assets/project-1.jpg` dengan screenshot website Anda sendiri.

Grid project menyesuaikan otomatis: 3 kolom di desktop, 2 kolom di tablet, 1 kolom di smartphone.

---

## 5. Upload ke GitHub

### Cara A: lewat website GitHub (paling mudah, tanpa perintah)

1. Buat akun di https://github.com jika belum punya.
2. Klik tombol **+** di kanan atas → **New repository**.
3. Isi **Repository name**: `portfolio-muhamad-ibnu`, pilih **Public**, lalu klik **Create repository**.
4. Di halaman repository yang masih kosong, klik tautan **uploading an existing file**.
5. Buka folder project di komputer, pilih **isi folder**-nya (`index.html`, `style.css`, `script.js`, `README.md`, dan folder `assets`), lalu seret ke halaman GitHub.
   > Penting: yang diunggah adalah **isi** folder, bukan folder `portfolio-muhamad-ibnu` itu sendiri. File `index.html` harus berada di halaman utama repository.
6. Tunggu sampai semua file terunggah, isi pesan commit (misalnya `Upload website portfolio`), lalu klik **Commit changes**.

### Cara B: lewat Git di terminal VS Code

Install Git dari https://git-scm.com, lalu buka terminal di VS Code (menu **Terminal → New Terminal**) dan jalankan:

```bash
git init
git add .
git commit -m "Upload website portfolio"
git branch -M main
git remote add origin https://github.com/USERNAME/portfolio-muhamad-ibnu.git
git push -u origin main
```

Ganti `USERNAME` dengan username GitHub Anda. Saat pertama kali push, GitHub akan meminta Anda login melalui browser.

Untuk memperbarui website di kemudian hari:

```bash
git add .
git commit -m "Update foto dan data diri"
git push
```

---

## 6. Mengaktifkan GitHub Pages

1. Buka repository `portfolio-muhamad-ibnu` di GitHub.
2. Klik tab **Settings** → pilih menu **Pages** di sidebar kiri.
3. Pada bagian **Build and deployment**:
   - **Source**: pilih **Deploy from a branch**
   - **Branch**: pilih **main** dan folder **/ (root)**, lalu klik **Save**
4. Tunggu sekitar 1–3 menit. Refresh halaman **Settings → Pages** sampai muncul tulisan **Your site is live at**:

```
https://USERNAME.github.io/portfolio-muhamad-ibnu/
```

---

## 7. Memeriksa Hasil Deployment

1. Buka tab **Actions** di repository. Proses bernama **pages build and deployment** harus bertanda centang hijau. Jika masih kuning, tunggu sebentar; jika merah, klik untuk melihat pesan errornya.
2. Buka alamat website Anda, lalu periksa daftar berikut:
   - [ ] Foto profil dan semua thumbnail project tampil
   - [ ] Semua menu navbar menggulir ke section yang benar
   - [ ] Tombol mode gelap/terang berfungsi
   - [ ] Hamburger menu bekerja di tampilan smartphone (`F12` → `Ctrl+Shift+M`)
   - [ ] Form menampilkan pesan error saat dikosongkan, dan membuka aplikasi email saat isian benar
   - [ ] Link Instagram, GitHub, LinkedIn, dan email mengarah ke akun Anda
   - [ ] Tidak ada error merah di tab **Console** (`F12`)
3. Buka juga dari HP Anda sendiri untuk memastikan tampilan responsif.
4. Jika perubahan belum terlihat setelah push, tunggu 1–2 menit lalu tekan `Ctrl+F5` (hard refresh) untuk membersihkan cache.

---

## Pertanyaan Umum

**Halaman GitHub Pages menampilkan error 404.**
Pastikan file `index.html` berada di root repository (bukan di dalam subfolder), nama filenya huruf kecil semua, dan branch yang dipilih di Settings → Pages sudah benar.

**Gambar tidak muncul setelah online, padahal di komputer muncul.**
Periksa huruf besar/kecil nama file. Windows tidak membedakannya, tetapi GitHub Pages membedakan. Bila gambar memang tidak ditemukan, website menampilkan placeholder gradient sehingga tampilan tidak rusak.

**Ikon atau font tidak muncul.**
Ikon (Font Awesome) dan font (Plus Jakarta Sans) dimuat dari internet. Pastikan koneksi aktif. Tanpa internet, website tetap berfungsi dengan font bawaan sistem.

**Bagaimana agar pesan dari form langsung masuk ke email tanpa membuka aplikasi email?**
Gunakan layanan form gratis seperti Formspree (https://formspree.io). Daftar, buat form, lalu ubah logika pengiriman di bagian `7. VALIDASI FORM KONTAK` pada `script.js` agar mengirim data ke endpoint Formspree menggunakan `fetch`. Tampilkan pesan "terkirim" hanya setelah server membalas sukses.

---

© Muhamad Ibnu Wijaya. Dibuat dengan HTML, CSS, dan JavaScript.
