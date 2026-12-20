// Dijalankan sebelum halaman dilukis.
// Enggan dipaparkan dalam bingkai laman lain (clickjacking); CSP melalui <meta> tidak menyokong frame-ancestors.
if (window.top !== window.self) document.documentElement.style.display = 'none';
// Tema: pilihan pengguna, jika tiada ikut peranti. Dipasang awal supaya tidak berkelip.
document.documentElement.dataset.tema = localStorage.getItem('duitku-tema') || (matchMedia('(prefers-color-scheme: light)').matches ? 'terang' : 'gelap');
