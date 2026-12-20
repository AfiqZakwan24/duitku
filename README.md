# DuitKu – Pengurusan Kewangan Peribadi

Aplikasi web (PWA) untuk merekod perbelanjaan, komitmen, tuntutan dan resit. Data setiap pengguna disimpan dalam **Google Drive mereka sendiri**. Tiada pelayan atau pangkalan data.

**Buka aplikasi:** https://afiqzakwan24.github.io/duitku/ · [Dasar privasi](https://afiqzakwan24.github.io/duitku/privacy.html)

*A personal finance PWA for expenses, commitments, claims and receipts, in Malay and English. Each user's data stays in their own Google Drive.*

## Ciri-ciri

| Modul | Fungsi |
|---|---|
| **Perbelanjaan** | Rekod harian dengan resit dan lokasi kedai; tapisan kategori, bank, jenis dan tarikh; padam mengikut hari atau bulan |
| **Komitmen** | Bulanan, tahunan atau selang tertentu, tarikh tamat, tanda selesai, pautan Google Calendar |
| **Tuntutan** | Senarai mengikut kategori, muat turun Excel dan ZIP resit |
| **Laporan** | Statistik, carta, baki bank, Excel bulanan dan tahunan |
| **Penyelenggaraan** | Kategori (dengan bank lalai), bank, jenis, import Excel, padam akaun & data |

Belanja boleh ditambah tanpa internet (teks sahaja) dan dihantar ke Drive bila talian kembali.

Juga: dwibahasa (BM / EN), mod terang dan gelap, boleh dipasang pada skrin utama.

Jenis rekod: **Belanja** menolak baki bank, **Simpanan** menambah, **Pindahan** memindahkan antara bank.

## Cara guna

1. Buka aplikasi dan log masuk dengan akaun Gmail.
2. Benarkan akses `drive.file` (hanya fail yang dicipta oleh DuitKu).
3. Tetapkan bank, baki awal dan kategori di **Penyelenggaraan**.
4. Tekan **Tambah belanja**. Pintasan: `Ctrl+Enter` simpan, `Ctrl+Shift+Enter` simpan dan tambah lagi.

## Susunan data dalam Google Drive

```
DuitKu/
├── tetapan.json
├── data/YYYY-MM.json
└── resit/YYYY-MM/Kategori/
```

## Import daripada Excel

Penyelenggaraan → **Import data**. Fail dibaca dalam pelayar sahaja. Rekod dipaparkan untuk disemak sebelum disimpan, dan rekod yang sudah ada dilangkau.

Susun atur yang disokong, dengan lima hari sebaris:

- **Templat:** tarikh di atas, kemudian lajur `Kenyataan | Kategori | Amaun` (lajur `Bank` sebelum `Amaun` juga diterima).
- **Lama:** kepala lajur `Kenyataan | nombor hari`, dengan bulan pada nama helaian (cth. `January`).

## Untuk pembangun

HTML, CSS dan JavaScript biasa; tiada langkah binaan.

| Fail | Kandungan |
|---|---|
| `index.html` | Antara muka dan gaya |
| `app.js` | Logik aplikasi |
| `drive.js` | Log masuk Google dan penyegerakan Drive |
| `sw.js` | Service worker (rangkaian dahulu, cache bila offline) |
| `privacy.html` | Dasar privasi |

Jalankan secara setempat:

```
python -m http.server 8765
```

Buka `http://localhost:8765`.

Untuk guna salinan anda sendiri:

1. Dalam Google Cloud, aktifkan **Google Drive API**.
2. Cipta **OAuth Client ID** jenis *Web application* dan daftarkan alamat laman anda di *Authorised JavaScript origins*.
3. Gantikan `CLIENT_ID` dalam `drive.js`. *Client secret* tidak diperlukan dan jangan sekali-kali dimasukkan ke dalam kod.
4. Naikkan nombor `CACHE` dalam `sw.js` setiap kali fail aplikasi berubah.

Pustaka (SweetAlert2, Select2, jQuery, ExcelJS, JSZip) dimuatkan daripada jsDelivr pada versi tetap dengan semakan integriti (SRI). Bila menukar versi, kemas kini hash-nya juga. Content-Security-Policy tidak membenarkan skrip sebaris.
