// Tukar bahasa halaman dasar privasi
  let bahasa = localStorage.getItem('duitku-bahasa') === 'en' ? 'en' : 'ms';
  const papar = () => {
    document.documentElement.lang = bahasa;
    document.title = bahasa === 'en' ? 'Privacy Policy – DuitKu' : 'Dasar Privasi – DuitKu';
    document.getElementById('ms').hidden = bahasa === 'en';
    document.getElementById('en').hidden = bahasa !== 'en';
    document.getElementById('bahasa').textContent = bahasa === 'en' ? 'BM' : 'EN';
  };
  document.getElementById('bahasa').onclick = () => {
    bahasa = bahasa === 'en' ? 'ms' : 'en';
    localStorage.setItem('duitku-bahasa', bahasa);
    papar();
  };
  papar();
