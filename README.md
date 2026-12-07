# Aplikasi Rekap Nilai Seminar PKL — Frontend Demo v2

## Menjalankan aplikasi
1. Ekstrak ZIP.
2. Buka `index.html` menggunakan browser modern (Chrome/Edge/Firefox).
3. Login demo:
   - Admin: `admin` / `admin123`
   - Penguji: `penguji` / `penguji123`

## Fitur versi 2
- Tema Light, BlueSky, dan Dark. Tombol tema berada di kanan topbar dan pilihan terakhir disimpan di browser.
- Import data siswa secara massal melalui CSV UTF-8. Gunakan tombol **Unduh Template CSV** agar susunan kolom sesuai.
- Penugasan penguji massal: pilih banyak siswa, pilih guru penguji, lalu terapkan sekaligus.
- Halaman **Cetak Laporan** dengan tiga jenis dokumen:
  1. Rekap Nilai Angkatan.
  2. Hasil Penilaian Individu.
  3. Form Penilaian Penguji.
- Halaman cetak dapat dicetak langsung atau disimpan sebagai PDF melalui dialog cetak browser.

## Format CSV import siswa
Header wajib: `NIS,Nama,Kelas,Tempat PKL`
Header opsional: `Angkatan`
Contoh:
```csv
NIS,Nama,Kelas,Tempat PKL,Angkatan
220101007,Contoh Siswa,XII TKRO 1,Bengkel Contoh,2026
```
Baris dengan NIS kosong, nama kosong, atau NIS yang sudah ada akan dilewati.

## Catatan penting
Ini masih frontend demonstrasi berbasis HTML, CSS, dan JavaScript. Data yang diimpor, penugasan, indikator, dan nilai tersimpan sementara di memori halaman (tema tersimpan di localStorage). Belum terhubung ke Google Apps Script/Google Spreadsheet dan belum memiliki autentikasi produksi. Untuk penggunaan sekolah secara nyata, tahap berikutnya adalah menghubungkan proses import, penugasan, penilaian, dan cetak laporan ke backend GAS.


## Pembaruan versi 2.1
- Navigasi **Rekap Nilai** dihapus; rekap hanya tersedia melalui **Cetak Laporan**.
- Menu **Penugasan** kini memiliki tab **Guru Pembimbing** dan **Guru Penguji**.
- Kedua jenis penugasan mendukung pemilihan banyak siswa sekaligus.
- Header identitas pada cetak hasil individu dan form penilaian disusun dalam tabel identitas yang rapi dan konsisten.


## Pembaruan data jadwal seminar TKRO
Data jadwal dari berkas `Jadwal_Seminar_PKL_TKRO_Revisi.xlsx` telah dimasukkan sebagai data awal aplikasi:
- 57 peserta aktif dari sheet **Jadwal Lengkap**.
- 4 hari pelaksanaan: 08–11 Desember 2026.
- Jam, tempat PKL, guru pembimbing/moderator, guru penguji, dan keterangan mengikuti berkas sumber.
- Baris istirahat dan slot cadangan/kosong tidak dimasukkan sebagai peserta.
- Daftar 15 nama guru pembimbing/penguji diambil dari nama yang tercantum pada jadwal.
- Sheet **Rekapitulasi & Beban** memiliki kolom rekap jumlah/durasi yang masih kosong; jumlah peserta per hari pada aplikasi dihitung dari baris peserta pada jadwal.

**Data yang tidak tersedia dalam berkas sumber:** NIS dan kelas siswa. Karena itu kolom NIS dan kelas ditampilkan sebagai kosong/— dan tidak diisi dengan data rekaan. Status penilaian awal seluruh peserta adalah belum dinilai.


## Pembaruan fitur versi 3
- **Cetak Jadwal Seminar:** pada halaman Jadwal Seminar tersedia filter tanggal. Pilih satu tanggal untuk mencetak jadwal pada tanggal tersebut, atau pilih Semua Tanggal untuk mencetak seluruh jadwal.
- **Cetak Nilai Individu:** tabel Data Siswa memiliki ikon cetak pada setiap baris. Ikon membuka halaman hasil penilaian individu untuk siswa terkait.
- **Tambah Jadwal Seminar:** formulir memungkinkan admin memilih siswa yang sudah terdaftar, tanggal, waktu, durasi, tempat PKL, guru pembimbing/moderator, guru penguji, dan keterangan. Data jadwal siswa yang dipilih akan diperbarui.
- Fitur cetak membuka jendela browser baru; izinkan pop-up dan gunakan dialog cetak untuk mencetak atau menyimpan PDF.

Catatan: aplikasi masih berupa frontend demo. Pada versi 7, data disimpan di localStorage browser, belum ke Google Spreadsheet atau backend server.


## Pembaruan versi 4
- CRUD Data Siswa: tambah, lihat, ubah, dan hapus data siswa.
- CRUD Data Guru: tambah, lihat, ubah, dan hapus data guru.
- Jabatan guru dapat dipilih sebagai Guru Pembimbing, Guru Penguji, atau keduanya. Daftar pilihan pada halaman Penugasan dan formulir jadwal mengikuti jabatan tersebut.
- CRUD Jadwal Seminar: tambah jadwal, ubah detail jadwal, dan hapus jadwal tanpa menghapus data siswa.
- Tabel Penugasan kini menampilkan Tempat PKL.
- Judul halaman dan cetak disederhanakan menjadi “Jadwal Seminar PKL”.
- Pada versi 7, data aplikasi disimpan di localStorage browser. Data bertahan saat reload pada browser/perangkat yang sama, tetapi belum tersinkron antarperangkat dan belum terhubung ke Google Apps Script/Spreadsheet.

## Pembaruan versi 5 — Tempat Seminar, Deteksi Bentrok, dan Tema Biru
- Jadwal seminar memiliki kolom **Tempat Seminar** tersendiri, terpisah dari **Tempat PKL**. Tempat seminar wajib diisi saat menambahkan atau mengubah jadwal.
- Saat menyimpan jadwal, aplikasi memeriksa tanggal, tempat seminar, dan rentang waktu. Jika ruangan/tempat yang sama digunakan pada waktu yang bertumpang tindih, aplikasi menampilkan peringatan berisi peserta dan waktu yang bentrok. Pengguna dapat membatalkan atau tetap menyimpan setelah konfirmasi.
- Tempat Seminar ditampilkan pada tabel jadwal dan dokumen cetak jadwal.
- Tema **BlueSky** diperbarui menjadi nuansa biru gelap/teduh. Header navigasi, teks, panel, tabel, formulir, dan tombol menyesuaikan tema.

Catatan: aplikasi tetap berupa frontend demonstrasi. Data aplikasi disimpan pada localStorage browser, sedangkan pilihan tema juga tersimpan pada browser.


## Pembaruan versi 6
- Tabel Jadwal Seminar tidak menggunakan scroll horizontal; pada layar tablet dan ponsel tampil sebagai kartu responsif.
- Tata letak aplikasi menyesuaikan ukuran desktop, tablet, dan ponsel.
- Pagination tersedia pada tabel di setiap halaman dengan pilihan 10, 20, atau 50 baris per halaman.
- Pencarian dan filter jadwal tetap bekerja bersama pagination.


## Pembaruan versi 7 — Penilaian, Kalender, Ruang, dan Dashboard

### Sistem penilaian penguji
- Form penilaian memuat seluruh komponen/indikator aktif beserta bobotnya.
- Nilai tiap komponen diisi pada rentang 0–100; nilai akhir dihitung otomatis menggunakan rata-rata berbobot.
- Penilaian hanya dapat difinalisasi jika total bobot seluruh komponen tepat 100% dan seluruh nilai telah diisi.
- Tersedia kolom Catatan Penguji dan Rekomendasi Penguji.
- Status peserta berubah menjadi **Selesai** setelah penilaian disimpan; peserta yang belum dinilai tetap berstatus **Belum dinilai**.
- Penguji dapat membuka kembali riwayat penilaian untuk koreksi. Admin dapat meninjau dan mengedit penilaian melalui menu **Hasil Penilaian**.

### Manajemen jadwal seminar
- Kalender bulanan menampilkan jumlah seminar per tanggal. Klik tanggal untuk memfilter tabel jadwal.
- Filter jadwal tersedia berdasarkan tanggal, guru penguji, serta pencarian peserta/tempat.
- Menu **Ruang Seminar** mengelola daftar saran ruang yang tersedia pada formulir jadwal. Nama ruang tetap dapat diketik manual.
- Peringatan bentrok memeriksa penggunaan ruang yang sama dan bentrok jadwal guru penguji pada tanggal serta rentang waktu yang bertumpang tindih. Admin dapat membatalkan atau tetap menyimpan setelah membaca peringatan.
- Cetak jadwal dapat difilter berdasarkan satu tanggal, satu penguji, atau kombinasi keduanya.

### Dashboard statistik
- Total peserta, sudah dinilai, belum dinilai, rata-rata nilai, dan nilai tertinggi.
- Grafik distribusi predikat A, B, C, dan D berdasarkan nilai akhir. Rentang predikat: A 90–100; B 80–89,99; C 70–79,99; D di bawah 70.

### Penyimpanan data dan batasan
- Data siswa, guru, indikator, ruang, jadwal, dan hasil penilaian kini disimpan pada **localStorage** browser. Data tetap tersedia setelah halaman di-reload atau browser dibuka kembali pada browser/perangkat yang sama.
- Karena belum menggunakan server/database, data tidak otomatis tersinkron antarperangkat atau antar pengguna. Menghapus data situs/browser dapat menghapus data aplikasi.
- Login masih akun demonstrasi di sisi frontend, bukan autentikasi aman untuk produksi. Jangan gunakan kredensial demo atau data pribadi sensitif untuk layanan publik sebelum backend dan autentikasi server diterapkan.
- Untuk penggunaan multi-penguji secara bersamaan, tahap berikutnya tetap memerlukan backend/database (misalnya Laravel + MySQL atau Google Apps Script + Spreadsheet).

---

# Versi 8 — Google Apps Script + Google Spreadsheet

## Perubahan antarmuka
- Kalender seminar bulanan dihapus.
- Halaman Jadwal Seminar tetap menyediakan filter tanggal, filter guru penguji, pencarian, peringatan bentrok, pengaturan ruang, dan cetak jadwal.
- Tabel jadwal dan pagination tetap dipertahankan.

## Arsitektur
- Frontend: file statis HTML/CSS/JavaScript, dapat diunggah ke GitHub Pages.
- Backend: `Code.gs` (Google Apps Script).
- Database: Google Spreadsheet.
- `config.js`: tempat memasukkan URL Web App Apps Script.
- Pembacaan data menggunakan JSONP dan penyimpanan perubahan menggunakan POST.
- Perubahan dikirim sebagai data yang berubah saja (delta), agar penilaian dari penguji yang berbeda tidak menimpa seluruh daftar siswa pada setiap penyimpanan.

## Langkah pemasangan backend
1. Buat Google Spreadsheet baru, misalnya **Database Seminar PKL TKRO**.
2. Buka **Extensions / Ekstensi → Apps Script**.
3. Hapus kode contoh, lalu salin seluruh isi file `Code.gs` dari paket ini ke editor Apps Script.
4. Simpan project.
5. Jalankan fungsi `setupDatabase` satu kali dari editor Apps Script. Berikan izin akses Spreadsheet saat diminta.
6. Kembali ke Spreadsheet. Akan tersedia sheet `Siswa`, `Guru`, `Indikator`, `Ruang`, dan `Pengaturan`.
7. Pada Apps Script, pilih **Deploy → New deployment → Web app**.
8. Untuk uji coba pribadi, batasi akses sesuai akun Google yang digunakan. URL Web App berakhiran `/exec`.
9. Buka `config.js` pada folder frontend, lalu isi variabel `window.SEMINAR_API_URL` dengan URL Web App tersebut.
10. Unggah seluruh isi folder frontend (`index.html`, `style.css`, `app.js`, `config.js`) ke repository GitHub Pages.
11. Buka alamat GitHub Pages. Pada koneksi pertama, data awal yang sudah ada di frontend akan dikirim ke Spreadsheet jika database masih kosong. Jika database sudah berisi data, data Spreadsheet akan menjadi sumber utama.

## Struktur database
Semua sheet data menggunakan tiga kolom dasar:
- `KEY`: identitas unik baris.
- `JSON_DATA`: isi data satu record dalam format JSON.
- `UPDATED_AT`: waktu terakhir record diperbarui.

Sheet `Pengaturan` menyimpan pasangan kunci dan nilai seperti angkatan aktif dan waktu sinkronisasi terakhir. Format JSON membuat seluruh detail penilaian, jadwal, dan atribut peserta tetap utuh.

## Penting — keamanan dan akun pengguna
Login `admin/admin123` dan `penguji/penguji123` pada frontend masih merupakan akun demonstrasi yang diperiksa di browser. Backend pada paket ini belum memiliki autentikasi server-side atau pembatasan hak akses per akun. URL Web App yang dibuka untuk publik dapat memungkinkan orang yang mengetahui URL membaca dan mengubah data Spreadsheet.

**Jangan gunakan deployment publik untuk data siswa dan nilai asli sebelum autentikasi server-side ditambahkan.** Untuk penggunaan sekolah, batasi akses Web App ke akun/domain Google sekolah jika tersedia. Jika sekolah tidak menggunakan Google Workspace, tahap berikutnya adalah menambahkan autentikasi server-side dan token sesi sebelum aplikasi dipakai secara resmi.

## Catatan sinkronisasi
- Data lokal browser dipakai sebagai cache/fallback; sumber utama saat URL backend diisi adalah Spreadsheet.
- Saat database kosong, frontend mengirim data awal yang ada pada aplikasi ke Spreadsheet.
- Perubahan data siswa, guru, indikator, ruang, dan angkatan dikirim ke backend.
- Browser lain akan membaca perubahan terbaru saat aplikasi dibuka atau dimuat ulang.
- Untuk perubahan bersamaan pada record siswa yang sama, gunakan satu penguji per siswa seperti alur aplikasi saat ini.


## Versi 9 — Akun Pembimbing, Perapian Jadwal, dan Periode Prakerin

Perubahan:
- Jadwal akun Penguji kini ditampilkan sebagai agenda per tanggal, diurutkan berdasarkan tanggal dan waktu, dengan kartu yang responsif untuk layar HP.
- Peran Guru Pembimbing tersedia. Pembimbing hanya melihat dashboard, jadwal bimbingan, dan daftar siswa yang ditugaskan kepadanya.
- Admin dapat membuat akun login guru dari menu Data Guru dengan mengisi username, password, dan memilih peran Guru Pembimbing dan/atau Guru Penguji.
- Password akun guru disimpan sebagai hash SHA-256 pada data frontend, bukan teks biasa.
- Menu Periode PKL memungkinkan admin membuat periode, mengubah data periode, dan mengaktifkan periode. Siswa yang dibuat atau diimpor akan masuk ke periode aktif.
- Dashboard, data siswa, penugasan, jadwal, hasil penilaian, serta laporan dibatasi ke periode aktif. Data periode lama tetap tersimpan dan dapat dibuka kembali dengan mengaktifkan periode tersebut.
- Data siswa versi lama tanpa `periodId` otomatis dimasukkan ke periode awal `PKL 2026`.

### Membuat akun Guru Pembimbing
1. Login sebagai Admin.
2. Buka menu **Data Guru** lalu pilih **Tambah Guru** atau edit guru yang sudah ada.
3. Isi nama dan NIP, kemudian masukkan **Username Login** dan **Password Login**.
4. Centang **Guru Pembimbing**. Jangan centang Guru Penguji jika akun tersebut hanya digunakan untuk pembimbing.
5. Simpan. Guru dapat login menggunakan username dan password yang dibuat.

### Mengelola Periode Prakerin
1. Buka menu **Periode PKL**.
2. Tambahkan periode, misalnya `PKL 2027`.
3. Pilih **Jadikan Aktif** pada periode yang akan digunakan.
4. Siswa baru dan hasil impor berikutnya otomatis ditautkan ke periode aktif. Saat mengedit siswa, periode juga dapat dipilih.

### Batasan keamanan yang wajib diperhatikan
Autentikasi pada versi ini masih berlangsung di frontend statis. Hash password menghindari penyimpanan password guru sebagai teks biasa, tetapi **bukan pengganti autentikasi server**. Endpoint Google Apps Script versi ini masih dapat membaca dan menerima perubahan data tanpa sesi login server. Karena itu, jangan membuka Web App ke publik untuk data siswa dan nilai nyata sebelum autentikasi server-side dan pembatasan hak akses pada endpoint diterapkan. Akun demo Admin juga masih berada di kode frontend.

### Pembaruan backend
Salin isi `Code.gs` versi 9 ke Apps Script, simpan, lalu lakukan **Deploy > Manage deployments > Edit > New version > Deploy**. Spreadsheet lama tetap digunakan; pengaturan periode akan disimpan sebagai entri baru di sheet `Pengaturan`. Setelah deployment, pertahankan URL `/exec` yang sama pada `config.js`.
