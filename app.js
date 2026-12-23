// Antara muka dan logik aplikasi DuitKu. Dimuatkan selepas drive.js.
  const $ = id => document.getElementById(id);
  const rm = sen => (sen / 100).toLocaleString('en-MY', {minimumFractionDigits: 2});
  // Dua bahasa: teks asal Bahasa Melayu dijadikan kunci. Nilai yang disimpan kekal dalam BM.
  const EN = {
    'Padam akaun & data': 'Delete account & data', 'Memindahkan folder DuitKu ke Trash Google Drive, membuang akses dan log keluar.': 'Moves the DuitKu folder to Google Drive Trash, removes access and signs you out.',
    'Dasar privasi': 'Privacy policy', 'Rekod perbelanjaan, komitmen, tuntutan dan resit anda.': 'Record your expenses, commitments, claims and receipts.',
    'Padam hari': 'Delete day', 'Padam bulan ini': 'Delete this month', 'Padam hasil tapisan': 'Delete filtered results', 'Tindakan ini tidak boleh diundur.': 'This cannot be undone.',
    'Ya, saya mahu padam semuanya': 'Yes, delete all of them', 'Tandakan kotak untuk teruskan.': 'Tick the box to continue.', 'rekod dipadam': 'records deleted',
    'Import data': 'Import data', 'Pilih fail Excel': 'Choose Excel file', 'Pindahkan rekod daripada Excel mengikut susun atur templat: tarikh di atas, kemudian Kenyataan, Kategori dan Amaun.': 'Move records from Excel in the template layout: the date on top, then Description, Category and Amount.',
    'Kenyataan': 'Description', 'Amaun (RM)': 'Amount (RM)', 'Kedai / Lokasi': 'Shop / Location', 'Resit': 'Receipt', 'cth. Sarapan Pagi': 'e.g. Breakfast',
    'Perbelanjaan bulan ini': 'Spending this month', 'Perbelanjaan': 'Spending', 'Tambah belanja': 'Add expense',
    'TAMBAH BELANJA': 'ADD EXPENSE', 'KEMASKINI': 'EDIT', 'Padam rekod': 'Delete record', 'Tarikh': 'Date',
    'Kembali ke bulan ini': 'Back to this month', 'Anda sedang mengemas kini': 'You are updating',
    'Bulan sebelumnya': 'Previous month', 'Bulan seterusnya': 'Next month', 'Pilih bulan': 'Choose month',
    'Tiada rekod': 'No records', 'HARI INI': 'TODAY', 'SEMALAM': 'YESTERDAY', 'Rekod dikemas kini': 'Record updated',
    'Pilih tarikh sehingga hari ini.': 'Choose a date up to today.',
    'Baki bank': 'Bank balances', 'Utama': 'Home', 'Komitmen': 'Commitments', 'Tuntutan': 'Claims', 'Laporan': 'Reports',
    '✕ Tutup': '✕ Close', 'Kategori': 'Category', 'Jenis': 'Type', 'Bank': 'Bank', 'Daripada bank': 'From bank', 'Ke bank': 'To bank',
    'Makan': 'Food', 'Minyak': 'Fuel', 'Bil': 'Bills', 'Rumah': 'Home', 'Peribadi': 'Personal', 'Tunai': 'Cash',
    'Belanja': 'Expense', 'Simpanan': 'Savings', 'Pindahan': 'Transfer',
    '📷 Ambil gambar atau pilih resit': '📷 Take a photo or choose a receipt',
    'Simpan & tambah lagi': 'Save & add another', 'Simpan': 'Save',
    'Kenyataan, cth. Sarapan Pagi': 'Description, e.g. Breakfast', 'Kenyataan': 'Description',
    'Amaun, taip nombor': 'Amount, type a number', 'Padam': 'Delete', 'Penyelenggaraan': 'Settings',
    '👁 Tunjuk jumlah': '👁 Show amounts', '🙈 Sembunyi jumlah': '🙈 Hide amounts',
    'Padam rekod?': 'Delete record?', 'Ya, padam': 'Yes, delete', 'Batal': 'Cancel', 'Rekod dipadam': 'Record deleted',
    'Belum lengkap': 'Incomplete', 'Masukkan amaun.': 'Enter an amount.', 'Masukkan kenyataan.': 'Enter a description.',
    'Bank sama': 'Same bank', 'Pilih bank penerima yang berbeza.': 'Choose a different receiving bank.',
    'Belanja disimpan': 'Expense saved', 'Kedai / Lokasi (pilihan)': 'Shop / Location (optional)', 'Kedai / Lokasi': 'Shop / Location', '📍 Guna lokasi semasa': '📍 Use current location', 'Cari di Maps': 'Search in Maps', 'Buang lokasi': 'Remove location', 'Lihat di Maps': 'View in Maps', 'Kedai': 'Shop',
    'Lokasi tidak dapat diperoleh. Benarkan akses lokasi dan cuba lagi.': 'Could not get your location. Allow location access and try again.', 'Gambar sedang diproses. Cuba sebentar lagi.': 'The image is still processing. Try again in a moment.', 'Pengurusan kewangan peribadi': 'Personal finance manager', 'Log masuk dengan Google': 'Sign in with Google',
    'Hanya akaun Gmail. Data anda disimpan dalam Google Drive anda sendiri.': 'Gmail accounts only. Your data is stored in your own Google Drive.',
    'Hidupkan Pengesahan 2 Langkah pada akaun Google anda untuk keselamatan.': 'Turn on 2-Step Verification on your Google account for security.',
    'Lakaran: rekod belum disimpan ke Google Drive.': 'Mockup: records are not yet saved to Google Drive.', 'Log masuk sebagai': 'Signed in as', 'Log keluar': 'Sign out', 'Log keluar?': 'Sign out?',
    'Log masuk gagal': 'Sign-in failed', 'Sila cuba sekali lagi.': 'Please try again.',
    'Perkhidmatan Google belum dimuatkan. Semak internet dan muat semula halaman.': 'Google services have not loaded. Check your internet and reload the page.',
    'Benarkan tetingkap pop-up, kemudian cuba lagi.': 'Allow pop-ups, then try again.', 'Akaun tidak dibenarkan': 'Account not allowed', 'Hanya akaun Gmail boleh digunakan.': 'Only Gmail accounts can be used.', 'Mengikut bulan': 'By month', 'Statistik': 'Statistics', 'Belanja harian': 'Daily spending', 'Purata sehari': 'Daily average', 'hari': 'days', 'daripada': 'of', 'Berbanding bulan lalu': 'Vs last month', 'lebih daripada': 'more than', 'kurang daripada': 'less than', 'Belanja terbesar': 'Biggest expense', 'Hari paling tinggi': 'Highest day', 'Kategori teratas': 'Top category', 'Hari tanpa belanja': 'No-spend days', 'Mengikut kategori': 'By category', 'Mengikut bank': 'By bank', 'Naik ke atas': 'Back to top', 'rekod': 'records', 'Semua perbelanjaan': 'All expenses', 'Belum dibina dalam lakaran ini': 'Not built in this mockup yet',
  };
  let bahasa = localStorage.getItem('duitku-bahasa') === 'en' ? 'en' : 'ms';
  const t = teks => bahasa === 'en' && Object.hasOwn(EN, teks) ? EN[teks] : teks;
  const temaTerang = () => document.documentElement.dataset.tema === 'terang';
  const warna = nama => getComputedStyle(document.documentElement).getPropertyValue(nama).trim();
  const dialog = opts => Swal.fire({...(!opts.toast && {heightAuto: false}), background: warna('--panel'), color: warna('--text'), confirmButtonColor: '#6a4cf0', cancelButtonColor: temaTerang() ? '#6b7794' : '#2a3658', ...opts});
  const toast = (title, icon = 'success') => {
    // Mesej "disimpan" ditangguhkan sehingga Google Drive benar-benar menyimpannya
    if (icon === 'success' && typeof adaPerubahan === 'function') {
      if (luarTalian || !navigator.onLine) title = t(hanyaRekodBaharu() ? 'Disimpan pada peranti' : 'Tiada internet: belum disimpan, jangan tutup aplikasi');
      else if (adaPerubahan()) { mesejSiap = title; return; }
    }
    return dialog({toast: true, position: 'top', icon, titleText: title, showConfirmButton: false, timer: 1800, timerProgressBar: true});
  };

  // Simpan nilai asal sebelum apa-apa diterjemah
  document.querySelectorAll('.chips button').forEach(b => b.dataset.v = b.textContent);
  const teksStatik = [], atributStatik = [];
  const pejalan = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  for (let n; (n = pejalan.nextNode());) {
    const kunci = n.textContent.trim();
    if (kunci in EN && n.parentElement.tagName !== 'SCRIPT') teksStatik.push([n, n.textContent, kunci]);
  }
  document.querySelectorAll('[aria-label], [placeholder]').forEach(e => ['aria-label', 'placeholder'].forEach(a => {
    if (e.hasAttribute(a)) atributStatik.push([e, a, e.getAttribute(a)]);
  }));

  // Tarikh contoh untuk lakaran
  const hariIso = d => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  const HARI_INI = hariIso(new Date()), SEMALAM = hariIso(new Date(Date.now() - 864e5)), BULAN_INI = HARI_INI.slice(0, 7);
  let bulan = BULAN_INI;
  const keDate = iso => new Date(iso + 'T12:00:00');
  const format = (iso, pilihanFormat) => keDate(iso).toLocaleDateString(bahasa === 'en' ? 'en-GB' : 'ms-MY', pilihanFormat);
  const namaBulan = b => format(b + '-01', {month: 'long', year: 'numeric'});
  const labelHari = iso => {
    const pendek = format(iso, {day: 'numeric', month: 'short'});
    const awalan = iso === HARI_INI ? t('HARI INI') + ' · ' : iso === SEMALAM ? t('SEMALAM') + ' · ' : '';
    return (awalan + pendek).toUpperCase();
  };
  const hariAkhir = b => `${b}-${new Date(+b.slice(0, 4), +b.slice(5), 0).getDate()}`;

  // Tarikh dipaparkan hari/bulan/tahun walau apa pun tetapan pelayar. Nilai sebenar kekal YYYY-MM-DD.
  const nilaiAsal = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value');
  function pasangTarikh(inp) {
    if (inp.dataset.pasang) return;
    inp.dataset.pasang = '1';
    const bungkus = el('div', 'tarikh-bungkus'), papar = el('div', 'field paparan');
    inp.replaceWith(bungkus);
    inp.className = '';
    bungkus.append(papar, inp);
    const segar = () => {
      const v = nilaiAsal.get.call(inp);
      papar.textContent = v ? v.split('-').reverse().join('/') : t('hh/bb/tttt');
      papar.classList.toggle('kosong', !v);
    };
    Object.defineProperty(inp, 'value', {get() { return nilaiAsal.get.call(inp); }, set(v) { nilaiAsal.set.call(inp, v); segar(); }});
    inp.addEventListener('input', segar);
    inp.addEventListener('change', segar);
    inp.addEventListener('click', () => inp.showPicker?.());
    segar();
  }
  // Select2 untuk pilihan dalam dialog. Senarai tetap (kekerapan, jenis) tidak perlu kotak carian.
  const pasangPilih = (...ids) => ids.forEach(id => jQuery('#' + id).select2({width: '100%', dropdownParent: jQuery(Swal.getPopup()), minimumResultsForSearch: ['kKekerapan', 'kJenis', 'tKesan'].includes(id) ? Infinity : 0}));
  // Komputer: kursor terus ke kotak carian. Telefon: hanya bila diketik, supaya papan kekunci tidak terus muncul.
  jQuery(document).on('select2:open', () => {
    if (matchMedia('(pointer: fine)').matches) document.querySelector('.select2-container--open .select2-search__field')?.focus();
  });

  // Butang memaparkan mod yang akan dipilih bila diketik
  function segarTema() {
    const terang = temaTerang();
    for (const id of ['tema', 'temaMasuk']) {
      $(id).textContent = terang ? '🌙' : '☀️';
      $(id).setAttribute('aria-label', t(terang ? 'Mod gelap' : 'Mod terang'));
      $(id).title = t(terang ? 'Mod gelap' : 'Mod terang');
    }
    document.querySelector('meta[name="theme-color"]').content = warna('--latar');
  }
  $('tema').onclick = $('temaMasuk').onclick = () => {
    const baharu = temaTerang() ? 'gelap' : 'terang';
    document.documentElement.dataset.tema = baharu;
    localStorage.setItem('duitku-tema', baharu);
    segarTema();
  };
  // Selagi pengguna belum memilih sendiri, ikut tetapan peranti
  matchMedia('(prefers-color-scheme: light)').addEventListener('change', e => {
    if (localStorage.getItem('duitku-tema')) return;
    document.documentElement.dataset.tema = e.matches ? 'terang' : 'gelap';
    segarTema();
  });

  function terjemah() {
    document.documentElement.lang = bahasa;
    teksStatik.forEach(([n, asal, kunci]) => n.textContent = asal.replace(kunci, t(kunci)));
    atributStatik.forEach(([e, a, asal]) => e.setAttribute(a, t(asal)));
    $('labelBank').textContent = t($('kotakKe').hidden ? 'Bank' : 'Daripada bank');
    $('tajukBorang').textContent = t(edit ? 'KEMASKINI' : 'TAMBAH BELANJA');
    segarTema();
    $('bahasa').textContent = bahasa === 'en' ? 'BM' : 'EN';
    $('bahasa').setAttribute('aria-label', bahasa === 'en' ? 'Tukar ke Bahasa Melayu' : 'Switch to English');
  }

  // Baki awal setiap bank (dalam sen)
  let AWAL = {Tunai: 0, Maybank: 0, BSN: 0, TnG: 0};
  let KATEGORI = ['Makan', 'Minyak', 'Bil', 'Rumah', 'Peribadi'];
  let KESAN = {Belanja: 'tolak', Simpanan: 'tambah', Pindahan: 'pindah'};
  let TIDAK_AKTIF = [];  // kategori yang disorok daripada borang, rekod lama kekal
  let BANK_KATEGORI = {};  // kategori → bank lalai, dipilih automatik dalam borang
  const bankKategori = k => Object.hasOwn(BANK_KATEGORI, k) && Object.hasOwn(AWAL, BANK_KATEGORI[k]) ? BANK_KATEGORI[k] : null;
  let bankManual = false;  // true bila pengguna sendiri memilih bank dalam borang semasa
  function bankIkutKategori(k) {
    const b = bankKategori(k);
    if (!bankManual && b) { tekan('bank', b); tunjukPilihan(); }
  }
  // Paparan senarai mengikut abjad (nama yang diterjemah). Susunan data asal, dan pilihan lalai borang, tidak berubah.
  const susun = senarai => [...senarai].sort((a, b) => t(a).localeCompare(t(b), bahasa, {sensitivity: 'base', numeric: true}));
  // Cip terpilih digulung ke dalam pandangan supaya tidak tersembunyi di hujung baris
  function tunjukPilihan() {
    for (const id of ['jenis']) {
      const b = $(id).querySelector('[aria-pressed="true"]');
      if (!b) continue;
      const cip = b.getBoundingClientRect(), baris = $(id).getBoundingClientRect();
      if (cip.left < baris.left) $(id).scrollLeft -= baris.left - cip.left;
      else if (cip.right > baris.right - 60) $(id).scrollLeft += cip.right - baris.right + 60;  // ruang untuk butang +
    }
  }
  // Kategori aktif, serta kategori sedia ada rekod yang sedang diedit
  const kategoriPilihan = semasa => KATEGORI.filter(k => !TIDAK_AKTIF.includes(k) || k === semasa);
  const contoh = (tarikh, nama, kategori, bank, sen, jenis = 'Belanja', ke = null) => ({tarikh, nama, kategori, bank, sen, jenis, ke});
  let rekod = [];
  const keterangan = r => KESAN[r.jenis] === 'pindah' ? `${t(r.kategori)} · ${t(r.bank)} → ${t(r.ke)}`
    : `${t(r.kategori)} · ${t(r.bank)}${KESAN[r.jenis] === 'tambah' ? ' · ' + t(r.jenis) : ''}`;
  // Belanja tolak, Simpanan tambah, Pindahan alih. Dikira sehingga akhir bulan yang dilihat.
  function kiraBaki() {
    const baki = {...AWAL};
    for (const r of rekod) {
      if (r.tarikh.slice(0, 7) > bulan) continue;
      if (KESAN[r.jenis] === 'tambah') baki[r.bank] += r.sen;
      else baki[r.bank] -= r.sen;
      if (KESAN[r.jenis] === 'pindah') baki[r.ke] += r.sen;
    }
    return baki;
  }

  let sorok = localStorage.getItem('duitku-sorok') === '1';
  $('sorok').onclick = $('sorokLaporan').onclick = () => {
    sorok = !sorok;
    localStorage.setItem('duitku-sorok', sorok ? '1' : '0');
    lukis();
  };

  const el = (tag, cls, text) => Object.assign(document.createElement(tag), {className: cls || '', textContent: text || ''});
  const tambah = senarai => senarai.reduce((a, r) => a + r.sen, 0);

  function lukis() {
    jadualSimpan();
    $('senaraiKedai').replaceChildren(...[...new Set(rekod.map(r => r.kedai).filter(Boolean))].map(k => Object.assign(document.createElement('option'), {value: k})));
    isiChips();
    lukisTetapan();
    lukisKomitmen();
    lukisTuntutan();
    lukisLaporan();
    lukisStatistik();
    for (const [id, teks, awalan] of [['eksportBulan', '⬇ ' + t('Excel bulan ini'), bulan], ['eksportTahun', `⬇ ${t('Excel tahun')} ${bulan.slice(0, 4)}`, bulan.slice(0, 4)]]) {
      if ($(id).classList.contains('muat')) continue;  // muat turun sedang berjalan, kekalkan loading
      $(id).textContent = teks;
      $(id).disabled = !rekod.some(r => r.tarikh.startsWith(awalan));
    }
    const ditapis = segarTapis();
    const bulanan = rekod.filter(r => r.tarikh.startsWith(bulan) && padanTapis(r)).sort((a, b) => b.tarikh.localeCompare(a.tarikh));
    const ikut = {};
    for (const r of bulanan) ikut[r.kategori] = (ikut[r.kategori] || 0) + r.sen;
    const jumlah = Object.values(ikut).reduce((a, v) => a + v, 0);
    const papar = v => sorok ? 'RM ••••' : 'RM ' + rm(v);

    $('namaBulan').textContent = namaBulan(bulan) + ' ▾';
    $('pilihBulan').value = bulan;
    $('amaranBulan').hidden = bulan === BULAN_INI || !$('halamanTetapan').hidden;
    $('amaranBulan').firstElementChild.textContent = `${t(bulan > BULAN_INI ? 'Anda sedang melihat' : 'Anda sedang mengemas kini')} ${namaBulan(bulan)}`;
    document.querySelector('.card .label').textContent = ditapis ? `${t('Perbelanjaan')} (${t('ditapis')})` : t(bulan === BULAN_INI ? 'Perbelanjaan bulan ini' : 'Perbelanjaan');
    $('belanja').textContent = papar(jumlah);
    $('sorok').textContent = $('sorokLaporan').textContent = t(sorok ? '👁 Tunjuk jumlah' : '🙈 Sembunyi jumlah');
    $('ikutKategori').replaceChildren(...Object.entries(ikut).sort((a, b) => b[1] - a[1]).map(([nama, v]) => {
      const baris = el('section'), atas = el('div'), bar = el('i'), isi = el('b');
      atas.append(el('span', '', t(nama)), el('span', 'num', papar(v)));
      isi.style.width = sorok ? '0' : (v / jumlah * 100) + '%';
      bar.append(isi);
      baris.append(atas, bar);
      return baris;
    }));
    $('bakiBank').replaceChildren(...susun(Object.keys(AWAL)).map(nama => [nama, kiraBaki()[nama]]).map(([nama, v]) => {
      const kotak = el('section');
      kotak.append(el('small', '', t(nama)), el('b', 'num', papar(v)));
      return kotak;
    }));

    const senarai = $('senarai');
    senarai.replaceChildren();
    if (bulanan.length) {
      const tajuk = el('div', 'tajuk-senarai');
      const padam = el('button', 'padam', `🗑 ${t(ditapis ? 'Padam hasil tapisan' : 'Padam bulan ini')}`);
      padam.onclick = () => padamRekod(bulanan, `${namaBulan(bulan)}${ditapis ? ` (${t('ditapis')})` : ''}`, true);
      tajuk.append(el('span', 'label', `${t(ditapis ? 'Hasil tapisan' : 'Semua perbelanjaan')} · ${bulanan.length} ${t('rekod')}`), padam);
      senarai.append(tajuk);
    }
    if (!bulanan.length) senarai.append(el('div', 'kosong', t(ditapis ? 'Tiada rekod sepadan' : 'Tiada rekod')));
    [...new Set(bulanan.map(r => r.tarikh))].forEach((tarikh, i) => {
      const kumpulan = bulanan.filter(r => r.tarikh === tarikh);
      const hari = el('details', 'hari'), kepala = el('summary', 'day');
      // Tiga tarikh teratas terbuka; pilihan pengguna diingati selagi aplikasi terbuka
      hari.open = hariBuka.get(tarikh) ?? i < 3;
      kepala.onclick = () => hariBuka.set(tarikh, !hari.open);
      kepala.append(el('span', '', `${labelHari(tarikh)} · ${kumpulan.length} ${t('rekod')}`), el('span', 'num', 'RM ' + rm(tambah(kumpulan))));
      hari.append(kepala);
      senarai.append(hari);
      const isi = el('div', 'isi');
      for (const r of kumpulan) {
        const kad = el('button', 'rekod');
        const meta = el('span', 'meta');
        const bank = KESAN[r.jenis] === 'pindah' ? `${t(r.bank)} → ${t(r.ke)}` : t(r.bank);
        meta.append(el('span', '', t(r.kategori)), el('span', '', bank));
        if (KESAN[r.jenis] === 'tambah') meta.append(el('span', '', t(r.jenis)));
        const lain = [r.kedai || r.koordinat ? `📍 ${r.kedai || ''}` : '', r.resit ? '📎' : '', r.catatan ? `📝 ${r.catatan}` : ''].filter(Boolean).join(' · ');
        kad.append(el('b', '', r.nama), el('span', 'num', rm(r.sen)), meta, el('small', '', lain));
        kad.onclick = () => bukaBorang(r);
        isi.append(kad);
      }
      const padam = el('button', 'padam', `🗑 ${t('Padam hari')}`);
      padam.setAttribute('aria-label', `${t('Padam hari')}: ${labelHari(tarikh)}`);
      padam.onclick = () => padamRekod(kumpulan, format(tarikh, {day: 'numeric', month: 'long', year: 'numeric'}));
      isi.append(padam);
      hari.append(isi);
    });
  }
  // Padam sekumpulan rekod (sehari atau sebulan). Hanya rekod yang sedang dipaparkan, jadi tapisan dihormati.
  async function padamRekod(senarai, tajuk, sebulan = false) {
    const jawab = await dialog({
      icon: 'warning', title: t('Padam rekod?'),
      text: `${tajuk}: ${senarai.length} ${t('rekod')}, RM ${rm(tambah(senarai))}. ${t('Tindakan ini tidak boleh diundur.')}`,
      // Padam sebulan perlu ditanda dahulu supaya tidak terpadam dengan sekali ketik
      ...(sebulan && {input: 'checkbox', inputPlaceholder: t('Ya, saya mahu padam semuanya'), inputValidator: v => v ? undefined : t('Tandakan kotak untuk teruskan.')}),
      showCancelButton: true, confirmButtonText: t('Ya, padam'), cancelButtonText: t('Batal'),
    });
    if (!jawab.isConfirmed) return;
    const buang = new Set(senarai);
    rekod = rekod.filter(r => !buang.has(r));
    if (document.body.classList.contains('adding')) tutupBorang();
    lukis();
    toast(`${senarai.length} ${t('rekod dipadam')}`);
  }
  const hariBuka = new Map();  // tarikh → terbuka atau tidak, mengikut ketikan pengguna

  // Tapisan skrin Utama: kategori, bank dan julat tarikh dalam bulan yang dilihat. Tidak disimpan.
  const tapis = {kategori: [], bank: [], jenis: [], dari: '', hingga: ''};  // senarai kosong bermaksud semua
  const antara = (pilihan, nilai) => !pilihan.length || pilihan.includes(nilai);
  const padanTapis = r => antara(tapis.kategori, r.kategori) && antara(tapis.bank, r.bank) && antara(tapis.jenis, r.jenis)
    && (!tapis.dari || r.tarikh >= tapis.dari) && (!tapis.hingga || r.tarikh <= tapis.hingga);
  function segarTapis() {
    for (const [id, kunci, senarai, semua] of [['fKategori', 'kategori', KATEGORI, 'Semua kategori'], ['fBank', 'bank', Object.keys(AWAL), 'Semua bank'], ['fJenis', 'jenis', Object.keys(KESAN), 'Semua jenis']]) {
      tapis[kunci] = tapis[kunci].filter(nama => senarai.includes(nama));  // buang yang sudah dinamakan semula atau dipadam
      const pilih = $(id), jq = jQuery(pilih), urutan = susun(senarai), tanda = JSON.stringify([bahasa, urutan]);
      // Dibina semula hanya bila senarai atau bahasa berubah, supaya dropdown yang sedang terbuka tidak rosak
      if (pilih.dataset.tanda !== tanda) {
        if (pilih.dataset.tanda) jq.select2('destroy');
        pilih.replaceChildren(...urutan.map(nama => new Option(t(nama), nama)));
        jq.select2({width: '100%', placeholder: t(semua), closeOnSelect: false});
        pilih.dataset.tanda = tanda;
      }
      jq.val(tapis[kunci]).trigger('change.select2');
    }
    for (const [id, kunci] of [['fDari', 'dari'], ['fHingga', 'hingga']]) {
      if (!tapis[kunci].startsWith(bulan)) tapis[kunci] = '';  // tarikh bulan lain tidak dibawa
      Object.assign($(id), {min: bulan + '-01', max: hariAkhir(bulan), value: tapis[kunci]});
    }
    const bilangan = Object.values(tapis).filter(v => v.length).length;
    $('tapis').classList.toggle('aktif', !!bilangan);
    $('tajukTapis').textContent = `🔍 ${t('Tapis')}${bilangan ? ` (${bilangan})` : ''}`;
    $('fKosong').hidden = !bilangan;
    document.querySelectorAll('#tapis [data-t]').forEach(e => e.textContent = t(e.dataset.t));
    return bilangan > 0;
  }
  function pasangTapis() {
    for (const [id, kunci] of [['fKategori', 'kategori'], ['fBank', 'bank'], ['fJenis', 'jenis']]) {
      jQuery('#' + id).on('change', () => { tapis[kunci] = jQuery('#' + id).val(); lukis(); });
    }
    pasangTarikh($('fDari'));
    pasangTarikh($('fHingga'));
    $('fDari').addEventListener('change', () => {
      tapis.dari = $('fDari').value;
      if (tapis.hingga && tapis.dari > tapis.hingga) tapis.hingga = tapis.dari;
      lukis();
    });
    $('fHingga').addEventListener('change', () => {
      tapis.hingga = $('fHingga').value;
      if (tapis.hingga && tapis.dari > tapis.hingga) tapis.dari = tapis.hingga;
      lukis();
    });
    $('fKosong').onclick = () => { Object.assign(tapis, {kategori: [], bank: [], jenis: [], dari: '', hingga: ''}); lukis(); };
  }

  // Lokasi kedai: hanya dihantar ke Google bila pengguna sendiri membuka Maps
  let koordinat = '', permintaanLokasi = 0;
  const pautanMaps = carian => 'https://www.google.com/maps/search/?' + new URLSearchParams({api: 1, query: carian});
  function segarLokasi() {
    const kedai = $('kedai').value.trim();
    $('cariMaps').hidden = !kedai;
    $('cariMaps').href = pautanMaps(kedai);
    $('titikMaps').hidden = $('buangTitik').hidden = !koordinat;
    $('titikMaps').href = pautanMaps(koordinat);
    $('titikMaps').textContent = `${t('Lihat di Maps')} (${koordinat})`;
  }
  $('kedai').oninput = segarLokasi;
  $('buangTitik').onclick = () => { koordinat = ''; segarLokasi(); };
  $('lokasiSemasa').onclick = () => {
    const nombor = ++permintaanLokasi;
    const gagal = () => dialog({icon: 'info', title: t('Lokasi tidak dapat diperoleh. Benarkan akses lokasi dan cuba lagi.')});
    if (!navigator.geolocation) return gagal();
    navigator.geolocation.getCurrentPosition(p => {
      if (nombor !== permintaanLokasi) return;  // borang sudah ditutup atau dikosongkan
      koordinat = `${p.coords.latitude.toFixed(5)},${p.coords.longitude.toFixed(5)}`;
      segarLokasi();
    }, () => { if (nombor === permintaanLokasi) gagal(); }, {enableHighAccuracy: true, timeout: 10000});
  };

  // Borang tambah dan kemaskini
  let sen = 0, edit = null;
  // Kategori dan bank ialah dropdown; jenis kekal butang (cip)
  const pilihan = id => $(id).tagName === 'SELECT' ? $(id).value : $(id).querySelector('[aria-pressed="true"]').dataset.v;
  const tekan = (id, nilai) => $(id).tagName === 'SELECT'
    ? void jQuery('#' + id).val(nilai).trigger('change.select2')
    : $(id).querySelectorAll('button').forEach(b => b.setAttribute('aria-pressed', b.dataset.v === nilai));
  function segarJenis() {
    const pindah = KESAN[pilihan('jenis')] === 'pindah';
    $('kotakKe').hidden = !pindah;
    $('labelBank').textContent = t(pindah ? 'Daripada bank' : 'Bank');
  }
  function kosongkan() { sen = 0; lampiran = null; koordinat = ''; permintaanLokasi++; $('kedai').value = ''; segarLokasi(); $('amaun').value = '0.00'; $('kenyataan').value = ''; segarResit(); }

  function bukaBorang(r = null) {
    edit = r;
    kosongkan();
    segarResit();
    $('tarikh').value = r ? r.tarikh : bulan === BULAN_INI ? HARI_INI : bulan > BULAN_INI ? bulan + '-01' : hariAkhir(bulan);
    const bank = Object.keys(AWAL);
    isiChips();
    const kategori = r ? r.kategori : kategoriPilihan()[0];
    bankManual = false;  // bank ikut kategori sehingga pengguna memilih bank sendiri
    tekan('kategori', kategori);
    tekan('bank', r ? r.bank : bankKategori(kategori) || bank[0]);
    tekan('jenis', r ? r.jenis : Object.keys(KESAN)[0]);
    tekan('ke', r && r.ke || bank[1] || bank[0]);
    if (r) {
      sen = r.sen;
      $('amaun').value = rm(sen);
      $('kenyataan').value = r.nama;
      $('kedai').value = r.kedai || '';
      koordinat = r.koordinat || '';
      segarLokasi();
    }
    $('tajukBorang').textContent = t(r ? 'KEMASKINI' : 'TAMBAH BELANJA');
    $('buang').hidden = !r;
    $('lagi').hidden = !!r;
    segarJenis();
    document.body.classList.add('adding');
    tunjukPilihan();
    fokusMula();
  }
  // Laptop terus ke Kenyataan; telefon ke amaun supaya papan kekunci tidak menutup pad nombor
  const skrinLebar = () => matchMedia('(min-width:700px) and (min-height:500px)').matches;
  // Komputer terus ke Kenyataan; telefon tidak memilih apa-apa, supaya pad nombor dan papan kekunci tidak muncul sendiri
  const fokusMula = () => skrinLebar() ? $('kenyataan').focus() : document.activeElement.blur();
  function tutupBorang() { edit = null; kosongkan(); document.body.classList.remove('adding'); }

  function simpan(tutup) {
    const nama = $('kenyataan').value.trim(), tarikh = $('tarikh').value;
    const amaran = (tajuk, teks) => dialog({icon: 'info', title: t(tajuk), text: t(teks)});
    if (memproses) return amaran('Belum lengkap', 'Gambar sedang diproses. Cuba sebentar lagi.');
    if (!sen) return amaran('Belum lengkap', 'Masukkan amaun.');
    if (!nama) return amaran('Belum lengkap', 'Masukkan kenyataan.');
    if (!tarikh) return amaran('Belum lengkap', 'Pilih tarikh.');
    const jenis = pilihan('jenis'), bank = pilihan('bank'), ke = KESAN[jenis] === 'pindah' ? pilihan('ke') : null;
    if (bank === ke) return amaran('Bank sama', 'Pilih bank penerima yang berbeza.');
    const baharu = contoh(tarikh, nama, pilihan('kategori'), bank, sen, jenis, ke);
    if (lampiran) Object.assign(baharu, {fail: lampiran, resit: lampiran.name, resitId: null});
    Object.assign(baharu, {kedai: $('kedai').value.trim(), koordinat});
    const dikemas = !!edit;
    if (edit) rekod[rekod.indexOf(edit)] = {...edit, ...baharu};
    else rekod.unshift(baharu);
    bulan = tarikh.slice(0, 7);  // tunjuk bulan tempat rekod itu berada
    hariBuka.set(tarikh, true);
    lukis();
    if (tutup || dikemas) tutupBorang(); else kosongkan();
    toast(t(dikemas ? 'Rekod dikemas kini' : 'Belanja disimpan'));
  }

  $('buang').onclick = async () => {
    const r = edit;
    const jawab = await dialog({icon: 'warning', title: t('Padam rekod?'), text: `${r.nama} – RM ${rm(r.sen)}`, showCancelButton: true, confirmButtonText: t('Ya, padam'), cancelButtonText: t('Batal')});
    if (!jawab.isConfirmed) return;
    rekod = rekod.filter(x => x !== r);
    tutupBorang();
    lukis();
    toast(t('Rekod dipadam'));
  };

  function taip(k) {
    const next = k === '⌫' ? Math.floor(sen / 10) : Number(String(sen) + k);
    if (next <= 99999999) sen = next;
    $('amaun').value = rm(sen);
  }
  $('pad').addEventListener('click', e => {
    if (e.target.tagName === 'BUTTON') taip(e.target.textContent);
  });
  // Papan kekunci laptop: taip amaun, Enter untuk simpan
  // Amaun diisi mengikut sen: taip 500 menjadi 5.00. Berlaku untuk pad, papan kekunci dan tampal.
  $('amaun').addEventListener('input', () => {
    const baharu = Number($('amaun').value.replace(/\D/g, ''));
    if (baharu <= 99999999) sen = baharu;
    $('amaun').value = rm(sen);
  });
  const kursorHujung = () => setTimeout(() => $('amaun').setSelectionRange($('amaun').value.length, $('amaun').value.length));
  $('amaun').addEventListener('click', kursorHujung);
  $('amaun').addEventListener('focus', () => {
    $('amaun').inputMode = skrinLebar() ? 'decimal' : 'none';  // telefon guna pad aplikasi, bukan papan kekunci
    $('tambah').classList.add('pad-buka');
    kursorHujung();
  });
  $('amaun').addEventListener('blur', () => $('tambah').classList.remove('pad-buka'));
  $('pad').addEventListener('pointerdown', e => e.preventDefault());  // fokus kekal pada amaun semasa menekan pad
  // Ketik di luar amaun menutup pad (Safari tidak sentiasa menghilangkan fokus sendiri)
  $('tambah').addEventListener('pointerdown', e => { if (!e.target.closest('.amount, #pad, .save')) $('amaun').blur(); });
  $('amaun').addEventListener('keydown', e => {
    if (e.key === 'Enter' && !e.ctrlKey && !e.metaKey) $('kenyataan').value.trim() ? simpan(true) : $('kenyataan').focus();
  });
  $('kenyataan').addEventListener('keydown', e => {
    if (e.key !== 'Enter') return;
    e.preventDefault();
    e.stopPropagation();
    if (!sen) return $('amaun').focus();  // amaun belum diisi: teruskan ke amaun
    $('kenyataan').blur();
    simpan(true);
  });
  document.querySelectorAll('.chips').forEach(group => group.addEventListener('click', e => {
    if (e.target.tagName !== 'BUTTON') return;
    if (e.target.dataset.baru) {
      // Item baharu terus dipilih, tanpa menutup borang
      borangTetapan(e.target.dataset.baru).then(nama => {
        if (!nama) return;
        tekan(group.id, nama);
        segarJenis();
      });
      return;
    }
    tekan(group.id, e.target.dataset.v);
    if (group.id === 'jenis') segarJenis();
  }));

  function pasangBorangPilih() {
    jQuery('#kategori, #bank, #ke').select2({width: '100%', minimumResultsForSearch: 0});
    jQuery('#kategori').on('select2:select', () => bankIkutKategori(pilihan('kategori')));
    jQuery('#bank').on('select2:select', () => { bankManual = true; });
    document.querySelectorAll('.baris-pilih .baru').forEach(b => b.onclick = async () => {
      const id = b.parentElement.querySelector('select').id;
      const nama = await borangTetapan(b.dataset.baru);  // item baharu terus dipilih, tanpa menutup borang
      if (!nama) return;
      tekan(id, nama);
      if (id === 'bank') bankManual = true;
      if (id === 'kategori') bankIkutKategori(nama);
    });
  }

  // Pilihan bulan
  const anjakBulan = (b, n) => { const m = nomborBulan(b + '-01') - 1 + n; return `${Math.floor(m / 12)}-${String(m % 12 + 1).padStart(2, '0')}`; };
  const halamanSemasa = () => ['Komitmen', 'Tuntutan', 'Laporan', 'Tetapan'].find(h => !$('halaman' + h).hidden) || 'Utama';
  // Bulan yang diperlukan oleh setiap modul. Laporan (baki terkumpul, Excel tahunan) dan Penyelenggaraan (tukar nama, import) perlukan semua.
  function bulanPerlu(nama, b) {
    if (nama === 'Laporan' || nama === 'Tetapan') return bulanFail();
    if (nama !== 'Komitmen') return [b];
    const perlu = [anjakBulan(b, -1), b, anjakBulan(b, 1)];  // bayaran awal atau lewat
    for (let x = anjakBulan(b, 2); x <= BULAN_INI; x = anjakBulan(x, 1)) perlu.push(x);
    return perlu;
  }
  // Muat bulan yang belum ada, dengan loading. Pulangkan false jika gagal, supaya data separuh tidak dipaparkan.
  async function pastikanDimuat(nama, b) {
    const perlu = bulanPerlu(nama, b).filter(belumDimuat);
    if (!perlu.length) return true;
    dialog({title: t('Memuatkan data'), allowOutsideClick: false, allowEscapeKey: false, showConfirmButton: false, didOpen: () => Swal.showLoading()});
    try {
      await muatBulan(perlu);
    } catch (e) {
      console.error(e.message);
      if (e.status === 401) { luputSesi(); paparStatus('tamat'); }
      dialog({icon: 'error', title: t('Gagal memuatkan data'), text: t(e.status === 401 ? 'Sesi tamat. Ketik "Sesi tamat" di bahagian atas untuk log masuk semula.' : 'Semak sambungan internet dan cuba lagi.')});
      return false;
    }
    Swal.close();
    return true;
  }
  async function tukarBulan(b) {
    if (!b) return;
    if (document.body.classList.contains('adding')) tutupBorang();
    if (!await pastikanDimuat(halamanSemasa(), b)) return lukis();
    bulan = b;
    lukis();
  }
  function anjak(langkah) {
    const d = keDate(bulan + '-01');
    d.setMonth(d.getMonth() + langkah);
    tukarBulan(`${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`);
  }
  $('sebelum').setAttribute('aria-label', 'Bulan sebelumnya');
  $('selepas').setAttribute('aria-label', 'Bulan seterusnya');
  atributStatik.push([$('sebelum'), 'aria-label', 'Bulan sebelumnya'], [$('selepas'), 'aria-label', 'Bulan seterusnya']);
  $('sebelum').onclick = () => anjak(-1);
  $('selepas').onclick = () => anjak(1);
  $('sebelum').title = '←';
  $('selepas').title = '→';
  // Bulan tidak ditukar semasa menaip, menatal cip, atau bila borang, dialog atau Penyelenggaraan dibuka
  const bolehTukarBulan = sasaran => !luarTalian && !sasaran.closest?.('input, select, textarea, [contenteditable], .select2-container, .chips')
    && !document.body.classList.contains('keluar') && !document.body.classList.contains('adding') && $('halamanTetapan').hidden
    && !(Swal.isVisible() && !Swal.getPopup().classList.contains('swal2-toast'));
  // Telefon: leret ke kiri untuk bulan seterusnya, ke kanan untuk bulan sebelumnya
  let mulaLeret = null;
  $('utama').addEventListener('touchstart', e => {
    const s = e.touches[0];
    mulaLeret = e.touches.length === 1 && bolehTukarBulan(e.target) ? {x: s.clientX, y: s.clientY, masa: Date.now()} : null;
  }, {passive: true});
  $('utama').addEventListener('touchend', e => {
    if (!mulaLeret) return;
    const s = e.changedTouches[0], dx = s.clientX - mulaLeret.x, dy = s.clientY - mulaLeret.y, pantas = Date.now() - mulaLeret.masa < 600;
    mulaLeret = null;
    // Mesti jelas mendatar, supaya menatal ke atas/bawah tidak menukar bulan
    if (pantas && Math.abs(dx) > 70 && Math.abs(dx) > Math.abs(dy) * 2) anjak(dx < 0 ? 1 : -1);
  }, {passive: true});
  // Anak panah kiri/kanan menukar bulan
  document.addEventListener('keydown', e => {
    if ((e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') || e.defaultPrevented || e.ctrlKey || e.metaKey || e.altKey || e.shiftKey) return;
    if (!bolehTukarBulan(e.target)) return;
    e.preventDefault();
    anjak(e.key === 'ArrowLeft' ? -1 : 1);
  });
  $('namaBulan').onclick = () => $('pilihBulan').showPicker?.();
  $('pilihBulan').onchange = e => tukarBulan(e.target.value);
  $('bulanIni').onclick = () => tukarBulan(BULAN_INI);

  // ---------- Modul Komitmen ----------
  Object.assign(EN, {
    'Tambah komitmen': 'Add commitment', 'Kemaskini komitmen': 'Edit commitment', 'Jumlah': 'Total', 'Sudah dibayar': 'Paid', 'Belum dibayar': 'Unpaid',
    'Selesai': 'Done', 'Lewat': 'Overdue', 'Belum': 'Pending', 'Tanda selesai': 'Mark as paid', 'Batal selesai': 'Undo',
    'Bulanan': 'Monthly', 'Tahunan': 'Yearly', 'Lain-lain': 'Other', 'Setiap': 'Every', 'bulan': 'months',
    'Nama komitmen': 'Commitment name', 'Amaun (RM)': 'Amount (RM)', 'Kekerapan': 'Frequency', 'Selang bulan (untuk Lain-lain)': 'Interval in months (for Other)',
    'Tarikh tamat (kosongkan jika tiada)': 'End date (leave blank if none)', 'Tiada tarikh tamat': 'No end date', 'hingga': 'until',
    'Tarikh tamat mestilah selepas tarikh akhir pertama.': 'The end date must be on or after the first due date.',
    'Tarikh akhir pertama': 'First due date', 'Tarikh bayaran': 'Payment date', 'Jumlah bayaran (RM)': 'Amount paid (RM)', 'Resit (gambar atau PDF)': 'Receipt (image or PDF)',
    'Masukkan nama dan amaun.': 'Enter a name and amount.', 'Selang bulan mestilah 1 hingga 60.': 'The interval must be 1 to 60 months.',
    'Muat naik resit (maksimum 5MB).': 'Upload a receipt (5MB at most).', 'Batalkan tanda selesai?': 'Undo this payment?',
    'Rekod perbelanjaannya akan dipadam.': 'Its expense record will be deleted.', 'Ya, batalkan': 'Yes, undo', 'Padam komitmen?': 'Delete commitment?',
    'Rekod bayaran lepas dikekalkan.': 'Past payment records are kept.', 'Komitmen disimpan': 'Commitment saved', 'Komitmen dipadam': 'Commitment deleted',
    'Direkodkan sebagai perbelanjaan': 'Recorded as an expense', 'Tiada komitmen bulan ini': 'No commitments this month',
    'komitmen perlu dibayar': 'commitments need paying', 'Catatan (pilihan)': 'Remark (optional)', '📅 Kalendar': '📅 Calendar',
    'Tiada resit (contohnya auto-debit)': 'No receipt (e.g. auto-debit)', 'Muat naik resit (maksimum 5MB) atau tandakan tiada resit.': 'Upload a receipt (5MB at most) or tick no receipt.',
  });
  let komitmen = [];

  const nomborBulan = iso => +iso.slice(0, 4) * 12 + +iso.slice(5, 7);
  const jatuhTempoh = (x, b) => { const beza = nomborBulan(b) - nomborBulan(x.mula); return beza >= 0 && beza % x.selang === 0 && (!x.tamat || tarikhAkhir(x, b) <= x.tamat); };
  const tarikhAkhir = (x, b) => `${b}-${String(Math.min(+x.mula.slice(8), +hariAkhir(b).slice(8))).padStart(2, '0')}`;
  const bayaran = (x, b) => rekod.find(r => r.komitmenId === x.id && r.tempoh === b);
  const kekerapan = x => x.selang === 1 ? t('Bulanan') : x.selang === 12 ? t('Tahunan') : `${t('Setiap')} ${x.selang} ${t('bulan')}`;

  function lukisKomitmen() {
    const bulanItu = komitmen.filter(x => jatuhTempoh(x, bulan) || bayaran(x, bulan)).sort((a, b) => tarikhAkhir(a, bulan).localeCompare(tarikhAkhir(b, bulan)));
    const dibayar = bulanItu.reduce((a, x) => a + (bayaran(x, bulan)?.sen || 0), 0);
    const belum = tambah(bulanItu.filter(x => !bayaran(x, bulan)));
    $('ringkasanKomitmen').replaceChildren(...[['Jumlah', dibayar + belum], ['Sudah dibayar', dibayar], ['Belum dibayar', belum]].map(([nama, v]) => {
      const kotak = el('section');
      kotak.append(el('small', '', t(nama)), el('b', 'num', 'RM ' + rm(v)));
      return kotak;
    }));
    const senarai = $('senaraiKomitmen');
    senarai.replaceChildren();
    if (!bulanItu.length) senarai.append(el('div', 'kosong', t('Tiada komitmen bulan ini')));
    for (const x of bulanItu) {
      const rekodBayar = bayaran(x, bulan), akhir = tarikhAkhir(x, bulan);
      const status = rekodBayar ? 'Selesai' : akhir < HARI_INI ? 'Lewat' : 'Belum';
      const kad = el('div', 'kom ' + status.toLowerCase());
      const butiran = el('button', 'butiran'), info = el('div', 'info');
      info.append(el('b', '', x.nama), el('small', '', `${format(akhir, {day: 'numeric', month: 'short'})} · ${kekerapan(x)} · ${t(x.bank)}${x.ke ? ' → ' + t(x.ke) : ''}${x.tamat ? ` · ${t('hingga')} ${x.tamat.split('-').reverse().join('/')}` : ''}`));
      butiran.append(info, el('div', 'num', 'RM ' + rm(rekodBayar ? rekodBayar.sen : x.sen)));
      butiran.onclick = () => borangKomitmen(x);
      const tindakan = el('button', 'tindakan', t(rekodBayar ? 'Batal selesai' : 'Tanda selesai'));
      tindakan.onclick = () => rekodBayar ? batalSelesai(rekodBayar) : tandaSelesai(x, bulan);
      const bawah = el('div', 'bawah');
      const kalendar = el('button', 'tindakan', t('📅 Kalendar'));
      const pautan = pautanKalendar(x);
      kalendar.hidden = !pautan;  // komitmen sudah tamat
      kalendar.onclick = () => window.open(pautan, '_blank', 'noopener');
      const butang = el('div', 'butang');
      butang.append(kalendar, tindakan);
      bawah.append(el('span', 'status', t(status)), butang);
      kad.append(butiran, bawah);
      if (rekodBayar?.catatan) kad.append(el('div', 'catatan', `📝 ${rekodBayar.catatan}`));
      senarai.append(kad);
    }
    // Peringatan: bulan semasa, lewat atau tinggal 7 hari
    const had = new Date(keDate(HARI_INI).getTime() + 7 * 864e5).toISOString().slice(0, 10);
    const perlu = komitmen.filter(x => jatuhTempoh(x, BULAN_INI) && !bayaran(x, BULAN_INI) && tarikhAkhir(x, BULAN_INI) <= had).length;
    $('peringatan').hidden = !perlu;
    $('peringatan').textContent = `⏰ ${perlu} ${t('komitmen perlu dibayar')} ›`;
  }

  // Dropdown tidak dibalut <label>: klik pada label diteruskan ke <select> asal dan membuka senarai pelayar bersama Select2
  const medan = (label, html) => { const tag = html.startsWith('<select') ? 'div' : 'label'; return `<${tag} class="medan"><span>${t(label)}</span>${html}</${tag}>`; };
  const selamat = teks => teks.replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
  const opsyen = (id, senarai) => `<select class="field" id="${id}">${senarai.map(v => `<option value="${selamat(v)}">${selamat(t(v))}</option>`).join('')}</select>`;
  const nilaiChips = id => [...$(id).options].map(o => o.value);

  // Pautan acara Google Calendar: pengguna sendiri yang menekan Simpan di sana.
  // Hanya nama komitmen dihantar, tanpa amaun atau bank.
  function pautanKalendar(x) {
    let b = BULAN_INI;
    for (let i = 0; i < 120 && !(jatuhTempoh(x, b) && tarikhAkhir(x, b) >= HARI_INI); i++) {
      const n = nomborBulan(b);  // nombor bulan + 1
      b = `${Math.floor(n / 12)}-${String(n % 12 + 1).padStart(2, '0')}`;
    }
    if (x.tamat && !(jatuhTempoh(x, b) && tarikhAkhir(x, b) >= HARI_INI)) return null;
    const mula = x.mula > HARI_INI ? x.mula : tarikhAkhir(x, b);
    const esok = new Date(keDate(mula).getTime() + 864e5).toISOString().slice(0, 10);
    const hari = +x.mula.slice(8);
    // Hari 29 hingga 31: guna hari terakhir yang ada dalam bulan itu
    const hujung = hari > 28 ? `;BYMONTHDAY=${Array.from({length: hari - 27}, (_, i) => 28 + i)};BYSETPOS=-1` : '';
    return 'https://calendar.google.com/calendar/render?' + new URLSearchParams({
      action: 'TEMPLATE', text: `DuitKu: ${x.nama}`, dates: `${mula.replaceAll('-', '')}/${esok.replaceAll('-', '')}`,
      recur: `RRULE:FREQ=MONTHLY;INTERVAL=${x.selang}${hujung}${x.tamat ? ';UNTIL=' + x.tamat.replaceAll('-', '') : ''}`,
    });
  }

  async function borangKomitmen(x = null) {
    const hasil = await dialog({
      title: t(x ? 'Kemaskini komitmen' : 'Tambah komitmen'),
      html: medan('Nama komitmen', '<input class="field" id="kNama" maxlength="60">')
        + medan('Amaun (RM)', '<input class="field" id="kAmaun" type="number" inputmode="decimal" step="0.01" min="0">')
        + medan('Kekerapan', opsyen('kKekerapan', ['Bulanan', 'Tahunan', 'Lain-lain']))
        + medan('Selang bulan (untuk Lain-lain)', '<input class="field" id="kSelang" type="number" min="1" max="60">')
        + medan('Tarikh akhir pertama', '<input class="field" id="kMula" type="date">')
        + medan('Tarikh tamat (kosongkan jika tiada)', '<input class="field" id="kTamat" type="date">')
        + `<button type="button" class="buang-tarikh" id="kBuangTamat">✕ ${t('Tiada tarikh tamat')}</button>`
        + medan('Kategori', opsyen('kKategori', susun(kategoriPilihan(x?.kategori))))
        + medan('Jenis', opsyen('kJenis', susun(Object.keys(KESAN))))
        + `<div id="kLabelBank">${medan('Bank', opsyen('kBank', nilaiChips('bank')))}</div>`
        + `<div id="kKotakKe">${medan('Ke bank', opsyen('kKe', nilaiChips('bank')))}</div>`,
      didOpen: () => {
        // Nilai pengguna diisi melalui .value, bukan dimasukkan ke dalam HTML
        $('kNama').value = x?.nama || '';
        $('kAmaun').value = x ? (x.sen / 100).toFixed(2) : '';
        $('kKekerapan').value = !x || x.selang === 1 ? 'Bulanan' : x.selang === 12 ? 'Tahunan' : 'Lain-lain';
        $('kSelang').value = x && ![1, 12].includes(x.selang) ? x.selang : 3;
        pasangTarikh($('kMula'));
        $('kMula').value = x?.mula || HARI_INI;
        pasangTarikh($('kTamat'));
        const segarTamat = () => $('kBuangTamat').hidden = !$('kTamat').value;
        $('kTamat').addEventListener('change', segarTamat);
        $('kBuangTamat').onclick = () => { $('kTamat').value = ''; segarTamat(); };
        $('kTamat').value = x?.tamat || '';
        segarTamat();
        $('kKategori').value = x?.kategori || kategoriPilihan()[0];
        $('kBank').value = x?.bank || bankKategori($('kKategori').value) || Object.keys(AWAL)[0];
        $('kJenis').value = x ? x.jenis : Object.keys(KESAN)[0];
        const bank = Object.keys(AWAL);
        $('kKe').value = x?.ke || bank.find(b => b !== $('kBank').value) || bank[0];
        const segarKe = () => {
          const pindah = KESAN[$('kJenis').value] === 'pindah';
          $('kKotakKe').hidden = !pindah;
          $('kLabelBank').firstElementChild.firstElementChild.textContent = t(pindah ? 'Daripada bank' : 'Bank');
        };
        pasangPilih('kKekerapan', 'kKategori', 'kJenis', 'kBank', 'kKe');
        let manual = false;  // bank ikut kategori sehingga pengguna memilih bank sendiri
        jQuery('#kJenis').on('change', segarKe);
        jQuery('#kBank').on('select2:select', () => { manual = true; });
        jQuery('#kKategori').on('change', () => {
          const b = bankKategori($('kKategori').value);
          if (!manual && b) jQuery('#kBank').val(b).trigger('change');
        });
        segarKe();
      },
      preConfirm: () => {
        const nama = $('kNama').value.trim(), sen = Math.round($('kAmaun').value * 100), jenisKekerapan = $('kKekerapan').value;
        const selang = jenisKekerapan === 'Bulanan' ? 1 : jenisKekerapan === 'Tahunan' ? 12 : +$('kSelang').value;
        if (!nama || !(sen > 0) || !$('kMula').value) return Swal.showValidationMessage(t('Masukkan nama dan amaun.'));
        if (!Number.isInteger(selang) || selang < 1 || selang > 60) return Swal.showValidationMessage(t('Selang bulan mestilah 1 hingga 60.'));
        const tamat = $('kTamat').value;
        if (tamat && tamat < $('kMula').value) return Swal.showValidationMessage(t('Tarikh tamat mestilah selepas tarikh akhir pertama.'));
        const jenis = $('kJenis').value, ke = KESAN[jenis] === 'pindah' ? $('kKe').value : null;
        if (ke && ke === $('kBank').value) return Swal.showValidationMessage(t('Pilih bank penerima yang berbeza.'));
        return {nama, sen, selang, mula: $('kMula').value, tamat, kategori: $('kKategori').value, bank: $('kBank').value, jenis, ke};
      },
      showCancelButton: true, confirmButtonText: t('Simpan'), cancelButtonText: t('Batal'),
      showDenyButton: !!x, denyButtonText: t('Padam'),
    });
    if (hasil.isDenied) {
      const pasti = await dialog({icon: 'warning', title: t('Padam komitmen?'), text: t('Rekod bayaran lepas dikekalkan.'), showCancelButton: true, confirmButtonText: t('Ya, padam'), cancelButtonText: t('Batal')});
      if (!pasti.isConfirmed) return;
      komitmen = komitmen.filter(y => y !== x);
      lukis();
      return toast(t('Komitmen dipadam'));
    }
    if (!hasil.isConfirmed) return;
    if (x) Object.assign(x, hasil.value);
    else komitmen.push({id: Date.now(), ...hasil.value});
    lukis();
    toast(t('Komitmen disimpan'));
  }

  async function tandaSelesai(x, tempoh) {
    const hasil = await dialog({
      titleText: x.nama,
      html: medan('Jumlah bayaran (RM)', '<input class="field" id="bAmaun" type="number" inputmode="decimal" step="0.01" min="0">')
        + medan('Tarikh bayaran', '<input class="field" id="bTarikh" type="date">')
        + medan('Resit (gambar atau PDF)', '<input class="field" id="bResit" type="file" accept="image/*,application/pdf">')
        + `<label class="semak"><input type="checkbox" id="bTiada">${t('Tiada resit (contohnya auto-debit)')}</label>`
        + medan('Catatan (pilihan)', '<input class="field" id="bCatatan" maxlength="120">'),
      didOpen: () => {
        $('bAmaun').value = (x.sen / 100).toFixed(2);
        pasangTarikh($('bTarikh'));
        $('bTarikh').value = HARI_INI;
        $('bTarikh').max = HARI_INI;
        $('bTiada').onchange = () => { $('bResit').disabled = $('bTiada').checked; if ($('bTiada').checked) $('bResit').value = ''; };
      },
      preConfirm: async () => {
        const sen = Math.round($('bAmaun').value * 100), tarikh = $('bTarikh').value, asal = $('bResit').files[0];
        const fail = asal && await mampat(asal);
        if (!(sen > 0)) return Swal.showValidationMessage(t('Masukkan amaun.'));
        if (!tarikh || tarikh > HARI_INI) return Swal.showValidationMessage(t('Pilih tarikh sehingga hari ini.'));
        const sah = fail && fail.size <= 5 * 1024 * 1024 && /^image\/|^application\/pdf$/.test(fail.type);
        if (!$('bTiada').checked && !sah) return Swal.showValidationMessage(t('Muat naik resit (maksimum 5MB) atau tandakan tiada resit.'));
        return {sen, tarikh, resit: $('bTiada').checked ? '' : fail.name, fail: $('bTiada').checked ? null : fail, catatan: $('bCatatan').value.trim()};  // lakaran: nama fail sahaja, fail tidak disimpan
      },
      showCancelButton: true, confirmButtonText: t('Tanda selesai'), cancelButtonText: t('Batal'),
    });
    if (!hasil.isConfirmed || bayaran(x, tempoh)) return;  // tidak boleh direkod dua kali
    const {sen, tarikh, resit, fail, catatan} = hasil.value;
    rekod.unshift({...contoh(tarikh, x.nama, x.kategori, x.bank, sen, x.jenis, KESAN[x.jenis] === 'pindah' ? x.ke : null), komitmenId: x.id, tempoh, resit, fail, catatan});
    lukis();
    toast(t('Direkodkan sebagai perbelanjaan'));
  }

  async function batalSelesai(r) {
    const jawab = await dialog({icon: 'warning', title: t('Batalkan tanda selesai?'), text: t('Rekod perbelanjaannya akan dipadam.'), showCancelButton: true, confirmButtonText: t('Ya, batalkan'), cancelButtonText: t('Batal')});
    if (!jawab.isConfirmed) return;
    rekod = rekod.filter(y => y !== r);
    lukis();
  }
  $('tambahKomitmen').onclick = () => borangKomitmen();

  // ---------- Lampiran resit (lakaran: disimpan dalam memori sahaja) ----------
  Object.assign(EN, {
    'Muat turun Excel': 'Download Excel', 'Menyediakan fail…': 'Preparing file…', 'Fail tidak dapat disediakan. Cuba lagi.': 'The file could not be prepared. Try again.', 'Muat turun resit (ZIP)': 'Download receipts (ZIP)', 'ada resit': 'with receipt',
    'Tiada perbelanjaan bulan ini': 'No expenses this month', 'Tiada resit': 'No receipt', 'Kenyataan': 'Description', 'Amaun (RM)': 'Amount (RM)', 'Resit': 'Receipt',
    'Gagal memuatkan pustaka. Semak sambungan internet.': 'Could not load the library. Check your internet connection.',
    'Resit mestilah gambar atau PDF, maksimum 5MB.': 'The receipt must be an image or PDF, 5MB at most.',
  });
  const resitSah = f => f && f.size <= 5 * 1024 * 1024 && /^image\/|^application\/pdf$/.test(f.type);
  let lampiran = null;
  function segarResit() {
    const nama = lampiran?.name || edit?.resit;
    $('bukaResit').hidden = !!lampiran || !edit?.resitId;
    $('bukaResit').textContent = t('Buka resit');
    if (edit?.resitId) $('bukaResit').href = `https://drive.google.com/file/d/${edit.resitId}/view`;
    $('teksResit').textContent = nama ? `📎 ${nama}` : t('📷 Ambil gambar atau pilih resit');
  }
  // Gambar besar dikecilkan (sisi terpanjang 1600px, JPEG) sebelum saiz disemak
  async function mampat(fail) {
    if (!/^image\/(jpeg|png|webp|heic|heif)$/.test(fail.type)) return fail;
    try {
      const gambar = await createImageBitmap(fail);  // orientasi kamera dikekalkan
      const skala = Math.min(1, 1600 / Math.max(gambar.width, gambar.height));
      if (skala === 1 && fail.size <= 500 * 1024) return fail;
      const kanvas = Object.assign(document.createElement('canvas'), {width: Math.round(gambar.width * skala), height: Math.round(gambar.height * skala)});
      const c = kanvas.getContext('2d');
      c.fillStyle = '#fff';  // latar putih untuk PNG lutsinar
      c.fillRect(0, 0, kanvas.width, kanvas.height);
      c.drawImage(gambar, 0, 0, kanvas.width, kanvas.height);
      const blob = await new Promise(siap => kanvas.toBlob(siap, 'image/jpeg', 0.8));
      if (!blob || blob.size >= fail.size) return fail;
      return new File([blob], fail.name.replace(/\.[^.]*$/, '') + '.jpg', {type: 'image/jpeg'});
    } catch { return fail; }
  }
  let memproses = false;
  async function lampirkan(asal) {
    if (!asal) return;
    memproses = true;
    const fail = await mampat(asal);
    memproses = false;
    if (!resitSah(fail)) return dialog({icon: 'info', title: t('Belum lengkap'), text: t('Resit mestilah gambar atau PDF, maksimum 5MB.')});
    lampiran = fail;
    segarResit();
  }
  $('failResit').onchange = e => { lampirkan(e.target.files[0]); e.target.value = ''; };
  document.addEventListener('paste', e => {
    if (!document.body.classList.contains('adding') || Swal.isVisible()) return;
    const fail = e.clipboardData?.files[0];
    if (fail) { e.preventDefault(); lampirkan(fail); }
  });
  // ---------- Modul Tuntutan ----------
  let katTuntutan = null;
  const senaraiTuntutan = () => rekod.filter(r => r.tarikh.startsWith(bulan) && r.kategori === katTuntutan)
    .sort((a, b) => a.tarikh.localeCompare(b.tarikh));
  const namaSelamat = teks => teks.replace(/[^\p{L}\p{N} _-]+/gu, '').trim().replace(/\s+/g, '-').slice(0, 40) || 'resit';
  const namaResit = (r, i) => `${String(i + 1).padStart(2, '0')}_${r.tarikh}_${namaSelamat(r.nama)}_${(r.sen / 100).toFixed(2)}.${namaSelamat(r.resit.split('.').pop())}`;

  function lukisTuntutan() {
    const ikut = {};
    for (const r of rekod) if (r.tarikh.startsWith(bulan)) ikut[r.kategori] = (ikut[r.kategori] || 0) + 1;
    if (!ikut[katTuntutan]) katTuntutan = susun(Object.keys(ikut))[0] || null;
    $('pilihKategori').replaceChildren(...susun(Object.keys(ikut)).map(nama => {
      const b = el('button', '', `${t(nama)} (${ikut[nama]})`);
      b.dataset.v = nama;
      b.setAttribute('aria-pressed', nama === katTuntutan);
      b.onclick = () => { katTuntutan = nama; lukis(); };
      return b;
    }));
    const pilih = senaraiTuntutan(), berfail = pilih.filter(r => r.resit).length;
    $('jumlahTuntutan').textContent = 'RM ' + rm(tambah(pilih));
    $('bilanganTuntutan').textContent = `${pilih.length} ${t('rekod')} · ${berfail} ${t('ada resit')}`;
    for (const [id, teks, boleh] of [['eksportExcel', 'Muat turun Excel', pilih.length], ['eksportZip', 'Muat turun resit (ZIP)', berfail]]) {
      if ($(id).classList.contains('muat')) continue;  // muat turun sedang berjalan, kekalkan loading
      $(id).textContent = '⬇ ' + t(teks);
      $(id).disabled = !boleh;
    }
    const senarai = $('senaraiTuntutan');
    senarai.replaceChildren();
    if (!pilih.length) senarai.append(el('div', 'kosong', t('Tiada perbelanjaan bulan ini')));
    for (const r of pilih) {
      const baris = el('button', 'row'), info = el('div', 'info');
      info.append(el('b', '', r.nama), el('small', '', `${format(r.tarikh, {day: 'numeric', month: 'short'})} · ${r.resit ? '📎 ' + t('Resit') : t('Tiada resit')}`));
      baris.append(el('div', 'dot'), info, el('div', 'num', rm(r.sen)));
      baris.onclick = () => bukaBorang(r);
      senarai.append(baris);
    }
  }

  // Pustaka dimuatkan hanya bila diperlukan. Aplikasi sebenar menyimpannya bersama kod.
  const dimuat = {};
  // Hash pustaka: kemas kini bersama versinya
  const SRI = {'https://cdn.jsdelivr.net/npm/exceljs@4.4.0/dist/exceljs.min.js': 'sha384-Pqp51FUN2/qzfxZxBCtF0stpc9ONI6MYZpVqmo8m20SoaQCzf+arZvACkLkirlPz', 'https://cdn.jsdelivr.net/npm/jszip@3.10.1/dist/jszip.min.js': 'sha384-+mbV2IY1Zk/X1p/nWllGySJSUN8uMs+gUAN10Or95UBH0fpj6GfKgPmgC5EXieXG'};
  const muat = src => dimuat[src] ||= new Promise((berjaya, gagal) => {
    const skrip = Object.assign(document.createElement('script'), {src, integrity: SRI[src], crossOrigin: 'anonymous'});
    skrip.onload = berjaya;
    skrip.onerror = () => { delete dimuat[src]; skrip.remove(); gagal(); };
    document.head.append(skrip);
  });
  function muatTurun(blob, nama) {
    const a = Object.assign(document.createElement('a'), {href: URL.createObjectURL(blob), download: nama});
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 10000);
  }
  const namaFail = hujung => `DuitKu_Tuntutan_${namaSelamat(t(katTuntutan))}_${bulan}.${hujung}`;
  const gagalMuat = () => dialog({icon: 'error', title: t('Gagal memuatkan pustaka. Semak sambungan internet.')});

  // Butang memaparkan loading sehingga fail siap dimuat turun, dan tidak boleh ditekan dua kali
  async function denganLoading(butang, kerja) {
    butang.classList.add('muat');
    butang.disabled = true;
    butang.setAttribute('aria-busy', 'true');
    butang.textContent = t('Menyediakan fail…');
    await new Promise(siap => setTimeout(siap, 50));  // beri masa loading dilukis sebelum kerja berat
    try {
      await kerja();
    } catch (e) {
      console.error(e.message);
      dialog({icon: 'error', title: t('Fail tidak dapat disediakan. Cuba lagi.')});
    } finally {
      butang.classList.remove('muat');
      butang.removeAttribute('aria-busy');
      lukis();  // pulihkan teks dan keadaan butang
    }
  }

  $('eksportExcel').onclick = () => denganLoading($('eksportExcel'), async () => {
    const nama = namaFail('xlsx');
    try { await muat('https://cdn.jsdelivr.net/npm/exceljs@4.4.0/dist/exceljs.min.js'); } catch { return gagalMuat(); }
    const pilih = senaraiTuntutan(), buku = new ExcelJS.Workbook(), helaian = buku.addWorksheet(t('Tuntutan'));
    helaian.columns = [6, 14, 36, 24, 14, 14, 14, 48].map(width => ({width}));
    helaian.addRow([`DuitKu – ${t('Tuntutan')}: ${t(katTuntutan)}, ${namaBulan(bulan)}`]).font = {bold: true, size: 14};
    helaian.addRow([]);
    helaian.addRow(['No.', t('Tarikh'), t('Kenyataan'), t('Kedai'), t('Bank'), t('Jenis'), t('Amaun (RM)'), t('Resit')]).font = {bold: true};
    let nombor = 0;
    pilih.forEach((r, i) => {
      // Teks pengguna disimpan sebagai rentetan, bukan formula
      helaian.addRow([++nombor, r.tarikh.split('-').reverse().join('/'), r.nama, r.kedai || '', t(r.bank), t(r.jenis), r.sen / 100, r.resit ? namaResit(r, i) : t('Tiada resit')]);
    });
    const akhir = helaian.rowCount;
    helaian.addRow(['', '', '', '', '', t('Jumlah'), {formula: `SUM(G4:G${akhir})`, result: tambah(pilih) / 100}]).font = {bold: true};
    helaian.getColumn(7).numFmt = '#,##0.00';
    muatTurun(new Blob([await buku.xlsx.writeBuffer()], {type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'}), nama);
  });
  $('eksportZip').onclick = () => denganLoading($('eksportZip'), async () => {
    const nama = namaFail('zip'), senarai = senaraiTuntutan();
    try { await muat('https://cdn.jsdelivr.net/npm/jszip@3.10.1/dist/jszip.min.js'); } catch { return gagalMuat(); }
    const zip = new JSZip();
    try {
      for (const [i, r] of senarai.entries()) if (r.resit) zip.file(namaResit(r, i), r.fail || await muatTurunResit(r.resitId));
    } catch { return dialog({icon: 'error', title: t('Gagal memuatkan data')}); }
    muatTurun(await zip.generateAsync({type: 'blob'}), nama);
  });

  // ---------- Modul Laporan ----------
  // Satu warna untuk magnitud; setiap palang dilabel terus, jadi tiada legenda
  function palang(bekas, baris, kosong) {
    const maks = Math.max(1, ...baris.map(b => b.nilai));
    $(bekas).replaceChildren(...baris.map(({label, nilai, teks, klik, semasa}) => {
      const item = el(klik ? 'button' : 'div'), atas = el('span'), landas = el('i'), isi = el('b');
      atas.append(el('span', '', label), el('span', 'num', teks));
      isi.style.width = sorok ? '0' : (nilai / maks * 100) + '%';
      landas.append(isi);
      item.append(atas, landas);
      if (klik) item.onclick = klik;
      if (semasa) item.setAttribute('aria-current', 'true');
      return item;
    }));
    if (!baris.length) $(bekas).append(el('div', 'kosong', kosong));
  }
  function lukisLaporan() {
    const papar = v => sorok ? 'RM ••••' : 'RM ' + rm(v);
    // Enam bulan sehingga bulan yang dilihat
    const bulanList = Array.from({length: 6}, (_, i) => {
      const n = nomborBulan(bulan + '-01') - 1 - i;
      return `${Math.floor(n / 12)}-${String(n % 12 + 1).padStart(2, '0')}`;
    }).reverse();
    palang('lapBulan', bulanList.map(b => {
      const nilai = tambah(rekod.filter(r => r.tarikh.startsWith(b)));
      return {label: namaBulan(b), nilai, teks: papar(nilai), klik: () => tukarBulan(b), semasa: b === bulan};
    }));
    const bulanan = rekod.filter(r => r.tarikh.startsWith(bulan)), jumlah = tambah(bulanan);
    for (const [bekas, medanRekod] of [['lapKategori', 'kategori'], ['lapBank', 'bank']]) {
      const ikut = {};
      for (const r of bulanan) ikut[r[medanRekod]] = (ikut[r[medanRekod]] || 0) + r.sen;
      palang(bekas, Object.entries(ikut).sort((a, b) => b[1] - a[1]).map(([nama, nilai]) => (
        {label: t(nama), nilai, teks: sorok ? papar(nilai) : `${papar(nilai)} · ${Math.round(nilai / jumlah * 100)}%`})), t('Tiada rekod'));
    }
  }

  // ---------- Muat turun perbelanjaan bulanan mengikut susun atur templat Excel ----------
  Object.assign(EN, {
    'Excel bulan ini': 'This month (Excel)', 'Excel tahun': 'Excel for', 'Bulan': 'Month', 'KESIMPULAN': 'SUMMARY', 'JUM. PERBELANJAAN': 'TOTAL SPENDING',
    'PERBELANJAAN': 'SPENDING', 'Amaun': 'Amount',
  });
  function helaianBulan(buku, bulan, namaHelaian) {
    const rekodBulan = rekod.filter(r => r.tarikh.startsWith(bulan)).sort((a, b) => a.tarikh.localeCompare(b.tarikh));
    const ws = buku.addWorksheet(namaHelaian), RM = '"RM"#,##0.00';
    const garis = {style: 'thin'}, kotak = {top: garis, left: garis, bottom: garis, right: garis};
    const sel = (baris, lajur, nilai, gaya = {}) => {
      const c = ws.getCell(baris, lajur);
      c.value = nilai;
      Object.assign(c, {font: {name: 'Aptos Narrow', size: 16}, border: kotak}, gaya);
      return c;
    };
    const tajuk = {font: {name: 'Aptos Narrow', size: 16, bold: true}, border: {}};
    const kepala = {font: {name: 'Aptos Narrow', size: 16, bold: true, color: {argb: 'FFFFFFFF'}}, fill: {type: 'pattern', pattern: 'solid', fgColor: {argb: 'FF0F9ED5'}}};
    const gayaJumlah = {font: {name: 'Aptos Narrow', size: 16, bold: true, color: {argb: 'FF3F3F3F'}}, fill: {type: 'pattern', pattern: 'solid', fgColor: {argb: 'FFF2F2F2'}}, numFmt: RM};
    ws.getColumn(1).width = 3;
    for (let i = 0; i < 6; i++) [30, 22, 16, 15].forEach((lebar, j) => ws.getColumn(2 + i * 4 + j).width = lebar);

    sel(2, 2, `${t('Bulan')} ${namaBulan(bulan)}`, {font: {name: 'Aptos Display', size: 18}, border: {}});
    const kategori = [...new Set(rekodBulan.map(r => r.kategori))];
    const barisJumlah = 6, mulaKategori = 7;
    let baris = mulaKategori + kategori.length + 1;
    sel(baris, 2, t('PERBELANJAAN'), tajuk);
    baris += 2;

    // Lima hari sebaris; kumpulan terakhir memuatkan baki hari dalam bulan, seperti templat
    const hariTerakhir = +hariAkhir(bulan).slice(8);
    const selJumlah = [], julat = [];
    for (let k = 0; k < 6; k++) {
      const mula = k * 5 + 1, akhir = k === 5 ? hariTerakhir : mula + 4;
      const hari = Array.from({length: akhir - mula + 1}, (_, i) => `${bulan}-${String(mula + i).padStart(2, '0')}`);
      const isi = hari.map(d => rekodBulan.filter(r => r.tarikh === d));
      const tinggi = Math.max(8, ...isi.map(x => x.length));
      hari.forEach((d, i) => {
        const lajur = 2 + i * 4, mulaData = baris + 2, hujungData = baris + 1 + tinggi;
        ws.mergeCells(baris, lajur, baris, lajur + 3);
        sel(baris, lajur, new Date(d + 'T00:00:00Z'), {numFmt: 'mmmm d, yyyy', alignment: {horizontal: 'center'}});
        ['Kenyataan', 'Kategori', 'Bank', 'Amaun'].forEach((nama, j) => sel(baris + 1, lajur + j, t(nama), kepala));
        for (let n = 0; n < tinggi; n++) {
          const r = isi[i][n];
          // Teks pengguna disimpan sebagai rentetan, bukan formula
          sel(mulaData + n, lajur, r ? r.nama + (r.kedai ? ` @ ${r.kedai}` : '') + (KESAN[r.jenis] === 'tolak' ? '' : ` (${t(r.jenis)})`) : null);
          sel(mulaData + n, lajur + 1, r ? t(r.kategori) : null);
          sel(mulaData + n, lajur + 2, r ? t(r.bank) + (r.ke ? ` → ${t(r.ke)}` : '') : null);
          sel(mulaData + n, lajur + 3, r ? r.sen / 100 : null, {numFmt: RM});
        }
        const huruf = c => ws.getColumn(c).letter;
        for (let j = 0; j < 3; j++) sel(hujungData + 1, lajur + j, null, gayaJumlah);
        sel(hujungData + 1, lajur + 3, {formula: `SUM(${huruf(lajur + 3)}${mulaData}:${huruf(lajur + 3)}${hujungData})`, result: tambah(isi[i]) / 100}, gayaJumlah);
        selJumlah.push(`${huruf(lajur + 3)}${hujungData + 1}`);
        julat.push([`$${huruf(lajur + 1)}$${mulaData}:$${huruf(lajur + 1)}$${hujungData}`, `$${huruf(lajur + 3)}$${mulaData}:$${huruf(lajur + 3)}$${hujungData}`]);
      });
      baris += tinggi + 4;
    }

    sel(4, 2, t('KESIMPULAN'), tajuk);
    sel(5, 2, t('Kenyataan'), kepala);
    sel(5, 3, t('Jumlah'), kepala);
    sel(barisJumlah, 2, t('JUM. PERBELANJAAN'), gayaJumlah);
    sel(barisJumlah, 3, {formula: `SUM(${selJumlah.join(',')})`, result: tambah(rekodBulan) / 100}, gayaJumlah);
    kategori.forEach((nama, i) => {
      const b = mulaKategori + i;
      sel(b, 2, t(nama));
      sel(b, 3, {formula: julat.map(([kat, amaun]) => `SUMIF(${kat},B${b},${amaun})`).join('+'), result: tambah(rekodBulan.filter(r => r.kategori === nama)) / 100}, {numFmt: RM});
    });
  }
  // Satu bulan, atau satu tahun dengan satu sheet bagi setiap bulan
  async function eksportPerbelanjaan(tahunan) {
    const dipilih = bulan;  // diambil sebelum menunggu, supaya menukar bulan tidak mengubah fail ini
    try { await muat('https://cdn.jsdelivr.net/npm/exceljs@4.4.0/dist/exceljs.min.js'); } catch { return gagalMuat(); }
    const tahun = dipilih.slice(0, 4), buku = new ExcelJS.Workbook();
    if (tahunan) {
      for (let m = 1; m <= 12; m++) {
        const b = `${tahun}-${String(m).padStart(2, '0')}`;
        helaianBulan(buku, b, format(b + '-01', {month: 'long'}));
      }
    } else helaianBulan(buku, dipilih, 'Sheet 1');
    muatTurun(new Blob([await buku.xlsx.writeBuffer()], {type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'}), `DuitKu_Perbelanjaan_${tahunan ? tahun : dipilih}.xlsx`);
  }
  $('eksportBulan').onclick = () => denganLoading($('eksportBulan'), () => eksportPerbelanjaan(false));
  $('eksportTahun').onclick = () => denganLoading($('eksportTahun'), () => eksportPerbelanjaan(true));

  // ---------- Statistik laporan ----------
  function lukisStatistik() {
    const bulanan = rekod.filter(r => r.tarikh.startsWith(bulan)), jumlah = tambah(bulanan);
    const papar = v => sorok ? 'RM ••••' : 'RM ' + rm(v);
    // Bulan semasa dikira sehingga hari ini sahaja, dan dibandingkan dengan tempoh yang sama bulan lalu
    const hariDikira = bulan === BULAN_INI ? +HARI_INI.slice(8) : +hariAkhir(bulan).slice(8);
    const n = nomborBulan(bulan + '-01') - 2;
    const lalu = `${Math.floor(n / 12)}-${String(n % 12 + 1).padStart(2, '0')}`;
    const rekodLalu = rekod.filter(r => r.tarikh.startsWith(lalu) && (bulan !== BULAN_INI || +r.tarikh.slice(8) <= hariDikira));
    const beza = jumlah - tambah(rekodLalu);
    const harian = Array.from({length: hariDikira}, (_, i) => {
      const tarikh = `${bulan}-${String(i + 1).padStart(2, '0')}`;
      return {tarikh, nilai: tambah(bulanan.filter(r => r.tarikh === tarikh))};
    });
    const pendek = tarikh => format(tarikh, {day: 'numeric', month: 'short'});
    const terbesar = bulanan.reduce((a, r) => !a || r.sen > a.sen ? r : a, null);
    const puncak = harian.reduce((a, h) => h.nilai > a.nilai ? h : a, harian[0]);
    const ikut = {};
    for (const r of bulanan) ikut[r.kategori] = (ikut[r.kategori] || 0) + r.sen;
    const teratas = Object.entries(ikut).sort((a, b) => b[1] - a[1])[0];
    const kotak = (tajuk, nilai, nota) => {
      const k = el('section');
      k.append(el('small', '', t(tajuk)), el('b', 'num', nilai), el('small', '', nota));
      return k;
    };
    $('statistik').replaceChildren(
      kotak('Purata sehari', papar(Math.round(jumlah / hariDikira)), `${hariDikira} ${t('hari')}`),
      kotak('Berbanding bulan lalu', rekodLalu.length ? (beza >= 0 ? '▲ ' : '▼ ') + papar(Math.abs(beza)) : '—',
        rekodLalu.length ? `${t(beza >= 0 ? 'lebih daripada' : 'kurang daripada')} ${bulan === BULAN_INI ? `1–${format(`${lalu}-${String(Math.min(hariDikira, +hariAkhir(lalu).slice(8))).padStart(2, '0')}`, {day: 'numeric', month: 'short'})}` : namaBulan(lalu)}` : t('Tiada rekod')),
      kotak('Belanja terbesar', terbesar ? papar(terbesar.sen) : '—', terbesar?.nama || t('Tiada rekod')),
      kotak('Hari paling tinggi', puncak.nilai ? pendek(puncak.tarikh) : '—', puncak.nilai ? papar(puncak.nilai) : t('Tiada rekod')),
      kotak('Kategori teratas', teratas ? t(teratas[0]) : '—', teratas && !sorok ? `${Math.round(teratas[1] / jumlah * 100)}%` : ''),
      kotak('Hari tanpa belanja', String(harian.filter(h => !h.nilai).length), `${t('daripada')} ${hariDikira} ${t('hari')}`),
    );
    // Carta harian: ketik palang untuk lihat angkanya
    const maks = Math.max(1, puncak.nilai);
    const teks = h => `${pendek(h.tarikh)} · ${papar(h.nilai)}`;
    $('harianTeks').textContent = puncak.nilai ? teks(puncak) : t('Tiada rekod');
    $('lapHarian').replaceChildren(...harian.map(h => {
      const b = el('button'), isi = el('i');
      isi.style.height = sorok || !h.nilai ? '0' : Math.max(3, h.nilai / maks * 100) + '%';
      b.append(isi);
      b.title = teks(h);
      b.setAttribute('aria-label', teks(h));
      b.onclick = b.onmouseenter = b.onfocus = () => $('harianTeks').textContent = teks(h);
      return b;
    }));
    $('paksiHarian').replaceChildren(el('span', '', pendek(harian[0].tarikh)), el('span', '', pendek(harian[harian.length - 1].tarikh)));
  }

  // ---------- Modul Penyelenggaraan ----------
  Object.assign(EN, {
    'Kembali': 'Back', 'Penyelenggaraan': 'Settings', 'Baki awal': 'Opening balance', 'Baki awal (RM)': 'Opening balance (RM)', 'Tambah': 'Add', 'Ubah': 'Edit',
    'Nama': 'Name', 'Kesan pada bank': 'Effect on bank', 'Tolak daripada bank': 'Deducts from bank', 'Tambah kepada bank': 'Adds to bank', 'Pindah antara bank': 'Moves between banks',
    'Masukkan nama yang belum digunakan.': 'Enter a name that is not already used.', 'Tidak boleh dipadam': 'Cannot be deleted',
    'Masih digunakan oleh rekod atau komitmen.': 'Still used by records or commitments.', 'Sekurang-kurangnya satu diperlukan.': 'At least one is required.',
    'Aktif': 'Active', 'Tidak aktif': 'Inactive', 'Sekurang-kurangnya satu kategori mesti aktif.': 'At least one category must stay active.',
    'Padam?': 'Delete?', 'Disimpan': 'Saved', 'Dipadam': 'Deleted',
    'Tapis': 'Filter', 'Semua kategori': 'All categories', 'Semua bank': 'All banks', 'Semua jenis': 'All types', 'Mod terang': 'Light mode', 'Mod gelap': 'Dark mode', 'Dari tarikh': 'From date', 'Hingga tarikh': 'To date',
    'Kosongkan tapisan': 'Clear filters', 'ditapis': 'filtered', 'Hasil tapisan': 'Filtered results', 'Tiada rekod sepadan': 'No matching records',
    'Bank lalai': 'Default bank', 'Tiada': 'None', 'hh/bb/tttt': 'dd/mm/yyyy', 'Pilih tarikh.': 'Choose a date.', 'Anda sedang melihat': 'You are viewing',
  });
  const NAMA_KESAN = {tolak: 'Tolak daripada bank', tambah: 'Tambah kepada bank', pindah: 'Pindah antara bank'};
  const digunakan = (jenisSenarai, nama) => jenisSenarai === 'kategori' ? [...rekod, ...komitmen].some(x => x.kategori === nama)
    : jenisSenarai === 'bank' ? [...rekod, ...komitmen].some(x => x.bank === nama || x.ke === nama)
    : [...rekod, ...komitmen].some(x => x.jenis === nama);
  const namaSemua = jenisSenarai => jenisSenarai === 'kategori' ? KATEGORI : Object.keys(jenisSenarai === 'bank' ? AWAL : KESAN);

  // Pilihan dalam borang belanja dibina semula daripada senarai semasa
  function isiChips() {
    for (const [id, senarai] of [['kategori', susun(kategoriPilihan(edit?.kategori))], ['bank', susun(Object.keys(AWAL))], ['ke', susun(Object.keys(AWAL))]]) {
      const pilih = $(id), dipilih = pilih.value, tanda = JSON.stringify([bahasa, senarai]);
      if (pilih.dataset.tanda === tanda) continue;
      pilih.replaceChildren(...senarai.map(nama => new Option(t(nama), nama)));
      pilih.dataset.tanda = tanda;
      tekan(id, senarai.includes(dipilih) ? dipilih : senarai[0]);
    }
    const senarai = susun(Object.keys(KESAN)), dipilih = $('jenis').querySelector('[aria-pressed="true"]')?.dataset.v;
    $('jenis').replaceChildren(...senarai.map(nama => {
      const b = el('button', '', t(nama));
      b.dataset.v = nama;
      return b;
    }));
    tekan('jenis', senarai.includes(dipilih) ? dipilih : senarai[0]);
    const baru = el('button', 'baru', '+');
    baru.setAttribute('aria-label', t('Tambah'));
    baru.dataset.baru = 'jenis';
    $('jenis').append(baru);
  }

  // Tukar nama turut mengemas kini rekod dan komitmen yang menggunakannya
  function tukarNama(jenisSenarai, lama, baru) {
    const medanRekod = jenisSenarai === 'bank' ? ['bank', 'ke'] : [jenisSenarai];
    for (const x of [...rekod, ...komitmen]) for (const m of medanRekod) if (x[m] === lama) x[m] = baru;
    const susunSemula = objek => Object.fromEntries(Object.entries(objek).map(([k, v]) => [k === lama ? baru : k, v]));
    if (jenisSenarai === 'kategori') {
      KATEGORI = KATEGORI.map(k => k === lama ? baru : k);
      TIDAK_AKTIF = TIDAK_AKTIF.map(k => k === lama ? baru : k);
      BANK_KATEGORI = susunSemula(BANK_KATEGORI);
    }
    else if (jenisSenarai === 'bank') {
      AWAL = susunSemula(AWAL);
      for (const k of Object.keys(BANK_KATEGORI)) if (BANK_KATEGORI[k] === lama) BANK_KATEGORI[k] = baru;
    }
    else KESAN = susunSemula(KESAN);
  }

  async function borangTetapan(jenisSenarai, lama = null) {
    const bank = jenisSenarai === 'bank', jenisBaru = jenisSenarai === 'jenis' && !lama, kat = jenisSenarai === 'kategori';
    const hasil = await dialog({
      title: `${t(lama ? 'Ubah' : 'Tambah')} – ${t({kategori: 'Kategori', bank: 'Bank', jenis: 'Jenis'}[jenisSenarai])}`,
      html: medan('Nama', '<input class="field" id="tNama" maxlength="30">')
        + (bank ? medan('Baki awal (RM)', '<input class="field" id="tAwal" type="number" inputmode="decimal" step="0.01">') : '')
        + (kat ? medan('Bank lalai', `<select class="field" id="tBankKat"><option value="">${t('Tiada')}</option>${susun(Object.keys(AWAL)).map(b => `<option value="${selamat(b)}">${selamat(t(b))}</option>`).join('')}</select>`) : '')
        + (jenisBaru ? medan('Kesan pada bank', `<select class="field" id="tKesan">${Object.entries(NAMA_KESAN).map(([k, v]) => `<option value="${k}">${t(v)}</option>`).join('')}</select>`) : ''),
      didOpen: () => {
        $('tNama').value = lama || '';
        if (bank) $('tAwal').value = ((AWAL[lama] || 0) / 100).toFixed(2);
        if (kat) $('tBankKat').value = bankKategori(lama) || '';
        pasangPilih(...['tBankKat', 'tKesan'].filter(id => $(id)));
      },
      preConfirm: () => {
        const nama = $('tNama').value.trim();
        const wujud = namaSemua(jenisSenarai).some(x => x !== lama && (x.toLowerCase() === nama.toLowerCase() || t(x).toLowerCase() === nama.toLowerCase()));
        if (!nama || wujud || nama in {}) return Swal.showValidationMessage(t('Masukkan nama yang belum digunakan.'));
        return {nama, awal: bank ? Math.round($('tAwal').value * 100) : 0, kesan: jenisBaru ? $('tKesan').value : null, bankLalai: kat ? $('tBankKat').value : ''};
      },
      showCancelButton: true, confirmButtonText: t('Simpan'), cancelButtonText: t('Batal'),
    });
    if (!hasil.isConfirmed) return;
    const {nama, awal, kesan, bankLalai} = hasil.value;
    if (lama && lama !== nama) tukarNama(jenisSenarai, lama, nama);
    if (kat && !lama) KATEGORI.push(nama);
    if (kat) { if (bankLalai) BANK_KATEGORI[nama] = bankLalai; else delete BANK_KATEGORI[nama]; }
    if (bank) AWAL[nama] = awal;
    if (jenisBaru) KESAN[nama] = kesan;
    lukis();
    toast(t('Disimpan'));
    return nama;
  }

  async function padamTetapan(jenisSenarai, nama) {
    const sebab = digunakan(jenisSenarai, nama) ? 'Masih digunakan oleh rekod atau komitmen.' : namaSemua(jenisSenarai).length < 2 ? 'Sekurang-kurangnya satu diperlukan.' : null;
    if (sebab) return dialog({icon: 'info', title: t('Tidak boleh dipadam'), text: t(sebab)});
    const jawab = await dialog({icon: 'warning', title: t('Padam?'), text: t(nama), showCancelButton: true, confirmButtonText: t('Ya, padam'), cancelButtonText: t('Batal')});
    if (!jawab.isConfirmed) return;
    if (jenisSenarai === 'kategori') {
      if (kategoriPilihan().length < 2 && !TIDAK_AKTIF.includes(nama)) return dialog({icon: 'info', title: t('Tidak boleh dipadam'), text: t('Sekurang-kurangnya satu kategori mesti aktif.')});
      KATEGORI = KATEGORI.filter(k => k !== nama);
      TIDAK_AKTIF = TIDAK_AKTIF.filter(k => k !== nama);
      delete BANK_KATEGORI[nama];
    }
    else {
      delete (jenisSenarai === 'bank' ? AWAL : KESAN)[nama];
      if (jenisSenarai === 'bank') for (const k of Object.keys(BANK_KATEGORI)) if (BANK_KATEGORI[k] === nama) delete BANK_KATEGORI[k];
    }
    lukis();
    toast(t('Dipadam'));
  }

  function tukarAktif(nama) {
    if (TIDAK_AKTIF.includes(nama)) TIDAK_AKTIF = TIDAK_AKTIF.filter(k => k !== nama);
    else if (kategoriPilihan().length < 2) return dialog({icon: 'info', title: t('Sekurang-kurangnya satu kategori mesti aktif.')});
    else TIDAK_AKTIF.push(nama);
    lukis();
  }

  function lukisTetapan() {
    for (const [jenisSenarai, bekas] of [['kategori', 'tKategori'], ['bank', 'tBank'], ['jenis', 'tJenis']]) {
      $(bekas).replaceChildren(...susun(namaSemua(jenisSenarai)).map(nama => {
        const baris = el('div', 'tetapan'), info = el('div', 'info'), ubah = el('button', '', '✎'), buang = el('button', '', '🗑');
        info.append(el('b', '', t(nama)));
        if (jenisSenarai === 'bank') info.append(el('small', '', `${t('Baki awal')}: RM ${sorok ? '••••' : rm(AWAL[nama])}`));
        if (jenisSenarai === 'jenis') info.append(el('small', '', t(NAMA_KESAN[KESAN[nama]])));
        if (jenisSenarai === 'kategori' && bankKategori(nama)) info.append(el('small', '', `${t('Bank lalai')}: ${t(bankKategori(nama))}`));
        ubah.setAttribute('aria-label', `${t('Ubah')} ${t(nama)}`);
        buang.setAttribute('aria-label', `${t('Padam')} ${t(nama)}`);
        ubah.onclick = () => borangTetapan(jenisSenarai, nama);
        buang.onclick = () => padamTetapan(jenisSenarai, nama);
        baris.append(info, ubah, buang);
        if (jenisSenarai === 'kategori') {
          const aktif = !TIDAK_AKTIF.includes(nama), suis = el('button', 'suis', t(aktif ? 'Aktif' : 'Tidak aktif'));
          suis.setAttribute('aria-pressed', aktif);
          suis.setAttribute('aria-label', `${t(nama)}: ${t(aktif ? 'Aktif' : 'Tidak aktif')}`);
          suis.onclick = () => tukarAktif(nama);
          baris.insertBefore(suis, ubah);
          baris.classList.toggle('mati', !aktif);
        }
        return baris;
      }));
    }
  }
  document.querySelectorAll('.lipat').forEach(d => {
    const kunci = 'duitku-lipat-' + d.dataset.seksyen;
    d.open = localStorage.getItem(kunci) !== '1';
    d.addEventListener('toggle', () => localStorage.setItem(kunci, d.open ? '0' : '1'));
  });
  document.querySelectorAll('[data-tambah]').forEach(b => b.onclick = () => borangTetapan(b.dataset.tambah));

  // ---------- Import daripada Excel (susun atur templat, atau muat turun DuitKu sendiri) ----------
  // Fail dibaca dalam pelayar sahaja. Lajur setiap hari: Kenyataan, Kategori, [Bank], Amaun; tarikh di atas kepala lajur.
  Object.assign(EN, {
    'Memuatkan data': 'Loading data', 'Tidak dapat memuatkan data terkini': 'Could not load the latest data', 'Sesi tamat. Ketik "Sesi tamat" di bahagian atas untuk log masuk semula.': 'Session expired. Tap "Session expired" at the top to sign in again.',
    'Membaca fail': 'Reading the file', 'Tidak dapat membaca fail ini.': 'This file could not be read.',
    'Tiada rekod ditemui. Pastikan fail mengikut susun atur templat.': 'No records found. Make sure the file follows the template layout.',
    'Bank untuk rekod tanpa bank': 'Bank for records without a bank', 
    'Kategori yang mempunyai bank lalai akan menggunakan bank itu.': 'Categories with a default bank use that bank.',
    'Pilih sekurang-kurangnya satu helaian.': 'Choose at least one sheet.', 'rekod diimport': 'records imported', 'sudah ada, dilangkau': 'already present, skipped',
    'baris tidak lengkap dilangkau': 'incomplete rows skipped', 'Semak sebelum import': 'Review before importing', 'Pilih bulan (helaian)': 'Choose month (sheet)',
    'rekod dipilih': 'records selected', 'sudah ada': 'already present', 'Kategori baharu': 'New categories', 'Bank baharu': 'New banks',
    'Sahkan import': 'Confirm import', 'Kategori untuk rekod tanpa kategori': 'Category for records without one', 'Pilih kategori': 'Choose a category',
    'Pilih kategori untuk rekod tanpa kategori.': 'Choose a category for records without one.', 'dalam fail': 'in file', 'Kategori baharu: pilih bank': 'New categories: choose a bank', 'Tiada rekod dipilih.': 'No records selected.',
  });
  const kecil = v => v.trim().toLowerCase();
  const nilaiSel = c => { const v = c.value; return v && typeof v === 'object' && !(v instanceof Date) ? v.richText ? v.richText.map(x => x.text).join('') : v.result ?? v.text ?? null : v; };
  const teksSel = c => String(nilaiSel(c) ?? '').trim();

  // Susun atur lama: "Kenyataan | 1 | Kenyataan2 | 2 ..." (nombor hari), tanpa kategori; bulan daripada nama helaian
  const NAMA_BULAN = [['january', 'januari', 'jan'], ['february', 'februari', 'feb'], ['march', 'mac'], ['april', 'apr'], ['may', 'mei'], ['june', 'jun'],
    ['july', 'julai', 'jul'], ['august', 'ogos', 'aug'], ['september', 'sep'], ['october', 'oktober', 'oct', 'okt'], ['november', 'nov'], ['december', 'disember', 'dec', 'dis']];
  function bacaLama(ws) {
    const padanan = kecil(ws.name).match(/^([a-z]+)(?:\s+(\d{4}))?$/);
    const bulanKe = padanan ? NAMA_BULAN.findIndex(n => n.includes(padanan[1])) + 1 : 0;
    const hasil = [], kepala = {}, tahun = {};
    let tidakLengkap = 0;
    if (!bulanKe) return {rekod: hasil, tidakLengkap};  // helaian templat atau sandaran tidak diambil
    ws.eachRow(baris => baris.eachCell(sel => {
      const v = nilaiSel(sel);
      if (v instanceof Date) tahun[v.getUTCFullYear()] = (tahun[v.getUTCFullYear()] || 0) + 1;
      if (!/^kenyataan\s*\d*$/i.test(teksSel(sel))) return;
      const hari = Number(nilaiSel(ws.getCell(sel.row, sel.col + 1)));
      if (Number.isInteger(hari) && hari >= 1 && hari <= 31) (kepala[sel.row] ||= []).push({lajur: sel.col, hari});
    }));
    const tahunIni = padanan[2] || Object.keys(tahun).sort((a, b) => tahun[b] - tahun[a])[0] || HARI_INI.slice(0, 4);
    const barisKepala = Object.keys(kepala).map(Number).sort((a, b) => a - b);
    barisKepala.forEach((b, i) => {
      for (const {lajur, hari} of kepala[b]) {
        const tarikh = `${tahunIni}-${String(bulanKe).padStart(2, '0')}-${String(hari).padStart(2, '0')}`;
        for (let r = b + 1; r < (barisKepala[i + 1] || ws.rowCount + 1); r++) {
          const amaunSel = ws.getCell(r, lajur + 1), nama = teksSel(ws.getCell(r, lajur)), sen = Math.round(Number(nilaiSel(amaunSel)) * 100);
          if (/^SUM\(/i.test(amaunSel.formula || '') && !nama) break;  // baris jumlah
          if (!nama && !(sen > 0)) continue;
          if (!nama || !(sen > 0) || sen > 99999999 || tarikh > hariAkhir(tarikh.slice(0, 7))) { tidakLengkap++; continue; }
          hasil.push({tarikh, nama: nama.slice(0, 80), kategori: '', bank: '', sen});
        }
      }
    });
    return {rekod: hasil, tidakLengkap};
  }

  function bacaHelaian(ws) {
    const hasil = [];
    let tidakLengkap = 0;
    ws.eachRow(baris => baris.eachCell(sel => {
      const b = sel.row, l = sel.col, di = (r, j) => ws.getCell(r, l + j);
      if (!['kenyataan', 'description'].includes(kecil(teksSel(sel))) || !['kategori', 'category'].includes(kecil(teksSel(di(b, 1))))) return;
      const adaBank = kecil(teksSel(di(b, 2))) === 'bank', lajurAmaun = adaBank ? 3 : 2;
      const tarikh = b > 1 ? nilaiSel(di(b - 1, 0)) : null;
      if (!(tarikh instanceof Date)) return;
      for (let r = b + 1; r <= ws.rowCount; r++) {
        const amaunSel = di(r, lajurAmaun), nama = teksSel(di(r, 0)), kategori = teksSel(di(r, 1)), amaun = nilaiSel(amaunSel);
        // Berhenti pada baris jumlah (formula SUM) atau kepala blok seterusnya
        if (/^SUM\(/i.test(amaunSel.formula || '') && !nama && !kategori) break;
        if (nilaiSel(di(r, 0)) instanceof Date || ['kenyataan', 'description'].includes(kecil(nama))) break;
        const sen = Math.round(Number(amaun) * 100);
        if (!nama && !(sen > 0)) continue;  // baris kosong
        if (!nama || !(sen > 0) || sen > 99999999) { tidakLengkap++; continue; }
        hasil.push({tarikh: tarikh.toISOString().slice(0, 10), nama: nama.slice(0, 80), kategori: kategori.slice(0, 30), bank: adaBank ? teksSel(di(r, 2)) : '', sen});
      }
    }));
    // "JUM. PERBELANJAAN" dalam helaian, untuk dibandingkan dengan jumlah yang dibaca
    let dalamFail = null;
    ws.eachRow(baris => baris.eachCell(sel => {
      if (dalamFail === null && kecil(teksSel(sel)) === 'jum. perbelanjaan') dalamFail = Math.round(Number(nilaiSel(ws.getCell(sel.row, sel.col + 1))) * 100);
    }));
    if (!hasil.length) { const lama = bacaLama(ws); return {nama: ws.name, dalamFail, ...lama}; }
    return {nama: ws.name, dalamFail, rekod: hasil, tidakLengkap};
  }

  // Padankan dengan nama sedia ada (huruf besar/kecil atau nama terjemahan); jika tiada, guna nama daripada fail
  const padanNama = (senarai, nama) => senarai.find(x => [x, Object.hasOwn(EN, x) ? EN[x] : x].some(v => kecil(v) === kecil(nama)));

  // Sediakan rekod untuk disemak. Tiada apa diubah sehingga pengguna mengesahkan.
  function sediakanImport(baris, bankLalai, pilihanBank = {}, katLalai = '') {
    const kunci = r => [r.tarikh, kecil(r.nama), r.sen, kecil(r.kategori)].join('|');
    const sediaAda = {};
    for (const r of rekod) for (const k of [kunci(r), kunci({...r, kategori: ''})]) sediaAda[k] = (sediaAda[k] || 0) + 1;
    const kategoriBaharu = [], bankBaharu = [];
    const namaAtauBaharu = (senarai, baharu, nama) => {
      const ada = padanNama(senarai, nama) || padanNama(baharu, nama);
      if (ada) return ada;
      const dipotong = nama.slice(0, 30);
      baharu.push(dipotong in {} ? `${dipotong} _` : dipotong);
      return baharu.at(-1);
    };
    const jenisTolak = Object.keys(KESAN).find(j => KESAN[j] === 'tolak') || Object.keys(KESAN)[0];
    return baris.map(x => {
      let {tarikh, nama, sen} = x, kedai = '', jenis = jenisTolak;
      // Muat turun DuitKu menambah "(Jenis)" dan "@ kedai" pada kenyataan
      const hujung = nama.match(/\s*\(([^()]+)\)$/), jenisHujung = hujung && padanNama(Object.keys(KESAN), hujung[1]);
      if (jenisHujung) { jenis = jenisHujung; nama = nama.slice(0, hujung.index); }
      const lokasi = nama.match(/^(.+?) @ (.+)$/);
      if (lokasi) [, nama, kedai] = lokasi;
      // Kategori dipadankan dengan yang sedia ada; jika tiada, ditambah sebagai baharu dengan bank pilihan pengguna
      // Tanpa kategori: ikut "(Nama kategori)" di hujung kenyataan, jika tiada ikut kategori yang dipilih
      const tanda = !x.kategori && hujung && !jenisHujung && padanNama(KATEGORI, hujung[1].trim());
      const namaAsal = x.kategori || tanda || katLalai, sepadan = namaAsal && padanNama(KATEGORI, namaAsal);
      const tidakSepadan = namaAsal && !sepadan ? namaAsal : null;
      const kategori = sepadan || (namaAsal ? namaAtauBaharu(KATEGORI, kategoriBaharu, namaAsal) : '');
      const bankBaru = tidakSepadan ? pilihanBank[kecil(namaAsal)] || bankLalai : null;
      const [dari, keAsal] = x.bank.split('→').map(v => v.trim());
      const bank = dari ? namaAtauBaharu(Object.keys(AWAL), bankBaharu, dari) : bankKategori(kategori) || bankBaru || bankLalai;
      let ke = null;
      if (KESAN[jenis] === 'pindah') {
        if (keAsal) ke = namaAtauBaharu(Object.keys(AWAL), bankBaharu, keAsal);
        else jenis = jenisTolak;
      }
      const data = {...contoh(tarikh, nama, kategori, bank, sen, jenis, ke), kedai};
      const k = kunci(x.kategori ? data : {...data, kategori: ''}), berganda = sediaAda[k] > 0;
      if (berganda) sediaAda[k]--;
      return {asal: x, data, berganda, tidakSepadan, bankBaru, perluKategori: !x.kategori && !tanda};
    });
  }

  function masukkanImport(senarai) {
    for (const {data, bankBaru} of senarai) {
      if (!KATEGORI.includes(data.kategori)) KATEGORI.push(data.kategori);
      if (bankBaru) BANK_KATEGORI[data.kategori] = bankBaru;  // bank pilihan menjadi bank lalai kategori baharu
      for (const b of [data.bank, data.ke]) if (b && !Object.hasOwn(AWAL, b)) AWAL[b] = 0;
      rekod.unshift(data);
    }
  }

  // Pilih bulan (helaian), semak setiap rekod, kemudian sahkan
  async function semakImport(helaian) {
    const dibuang = new Set();  // rekod yang pengguna nyahtanda
    const pilihanBank = {};  // kategori baharu → bank pilihan pengguna
    let senarai = [];
    const dipilih = () => senarai.filter(x => !x.berganda && !dibuang.has(x.asal));
    const bulanDi = h => [...new Set(h.rekod.map(r => r.tarikh.slice(0, 7)))].sort().map(namaBulan).join(', ');
    const lukisPratonton = () => {
      const popup = Swal.getPopup();
      const baris = [...popup.querySelectorAll('[data-helaian]:checked')].flatMap(c => helaian[c.dataset.helaian].rekod).sort((a, b) => a.tarikh.localeCompare(b.tarikh));
      senarai = sediakanImport(baris, $('iBank').value, pilihanBank, $('iKategori').value);
      $('iKotakKategori').hidden = !senarai.some(x => x.perluKategori);
      lukisPadanan();
      $('iSenarai').replaceChildren(...senarai.map(x => {
        const r = x.data, label = el('label', 'semak imp' + (x.berganda ? ' ada' : '')), kotak = el('input'), info = el('span'), teks = el('span', 'info');
        Object.assign(kotak, {type: 'checkbox', checked: !x.berganda && !dibuang.has(x.asal), disabled: x.berganda});
        kotak.onchange = () => { dibuang[kotak.checked ? 'delete' : 'add'](x.asal); segarJumlah(); };
        teks.append(el('b', '', r.nama), el('small', '', [r.tarikh.split('-').reverse().join('/'), r.kategori ? t(r.kategori) : '?', t(r.bank) + (r.ke ? ` → ${t(r.ke)}` : ''), r.jenis === Object.keys(KESAN)[0] ? '' : t(r.jenis), r.kedai, x.berganda ? t('sudah ada') : ''].filter(Boolean).join(' · ')));
        info.className = 'num';
        info.textContent = rm(r.sen);
        label.append(kotak, teks, info);
        return label;
      }));
      if (!senarai.length) $('iSenarai').append(el('div', 'kosong', t('Pilih sekurang-kurangnya satu helaian.')));
      segarJumlah();
    };
    // Dibina semula hanya bila senarai kategori berubah, supaya dropdown kekal
    const lukisPadanan = () => {
      const bilangan = {}, nama = {};
      for (const x of senarai) if (x.tidakSepadan) {
        const k = kecil(x.tidakSepadan);
        bilangan[k] = (bilangan[k] || 0) + 1;
        nama[k] ||= x.tidakSepadan;
      }
      const kunci = Object.keys(bilangan).sort(), bekas = $('iKat'), tanda = JSON.stringify([$('iBank').value, ...kunci.map(k => [k, bilangan[k]])]);
      $('iKatTajuk').hidden = bekas.hidden = !kunci.length;
      $('iKatTajuk').textContent = `${t('Kategori baharu: pilih bank')} (${kunci.length})`;
      if (bekas.dataset.tanda === tanda) return;
      bekas.dataset.tanda = tanda;
      bekas.replaceChildren(...kunci.map((k, i) => {
        const baris = el('div', 'imp-kat'), label = el('span'), pilih = el('select', 'field');
        label.append(el('b', '', nama[k]), el('small', '', `${bilangan[k]} ${t('rekod')}`));
        pilih.id = 'iKat' + i;
        pilih.setAttribute('aria-label', `${t('Bank')}: ${nama[k]}`);
        pilih.append(...susun(Object.keys(AWAL)).map(v => new Option(t(v), v)));
        pilih.value = pilihanBank[k] || $('iBank').value;
        baris.append(label, pilih);
        return baris;
      }));
      kunci.forEach((k, i) => {
        pasangPilih('iKat' + i);
        jQuery('#iKat' + i).on('change', () => { pilihanBank[k] = $('iKat' + i).value; lukisPratonton(); });
      });
    };
    const segarJumlah = () => {
      const pilih = dipilih(), ada = senarai.filter(x => x.berganda).length;
      const baharu = (ambil, senaraiSedia) => [...new Set(pilih.flatMap(ambil).filter(v => v && !senaraiSedia.includes(v)))];
      const kat = baharu(x => [x.data.kategori], KATEGORI), bank = baharu(x => [x.data.bank, x.data.ke], Object.keys(AWAL));
      $('iJumlah').textContent = `${pilih.length} ${t('rekod dipilih')} · RM ${rm(tambah(pilih.map(x => x.data)))}${ada ? ` · ${ada} ${t('sudah ada, dilangkau')}` : ''}`;
      $('iBaharu').textContent = [kat.length ? `${t('Kategori baharu')}: ${kat.join(', ')}` : '', bank.length ? `${t('Bank baharu')}: ${bank.join(', ')}` : ''].filter(Boolean).join(' · ');
      Swal.getConfirmButton().textContent = `${t('Sahkan import')} (${pilih.length})`;
    };
    const tidakLengkap = helaian.reduce((a, h) => a + h.tidakLengkap, 0);
    const hasil = await dialog({
      title: t('Semak sebelum import'), width: 'min(640px, 96vw)',
      html: `<div class="label imp-tajuk">${t('Pilih bulan (helaian)')}</div><div id="iHelaian" class="imp-helaian"></div>`
        + '<div id="iKotakKategori">' + medan('Kategori untuk rekod tanpa kategori', `<select class="field" id="iKategori"><option value="">${t('Pilih kategori')}</option>${susun(KATEGORI).map(k => `<option value="${selamat(k)}">${selamat(t(k))}</option>`).join('')}</select>`) + '</div>'
        + medan('Bank untuk rekod tanpa bank', opsyen('iBank', susun(Object.keys(AWAL))))
        + '<div class="label imp-tajuk" id="iKatTajuk"></div><div id="iKat" class="imp-kategori"></div>'
        + `<p class="nota">${t('Kategori yang mempunyai bank lalai akan menggunakan bank itu.')}${tidakLengkap ? ` ${tidakLengkap} ${t('baris tidak lengkap dilangkau')}.` : ''}</p>`
        + '<div id="iSenarai" class="imp-senarai"></div><p class="imp-jumlah" id="iJumlah"></p><p class="nota" id="iBaharu"></p>',
      didOpen: () => {
        $('iHelaian').append(...helaian.map((h, i) => {
          const label = el('label', 'semak'), kotak = el('input'), teks = el('span');
          Object.assign(kotak, {type: 'checkbox', checked: true});
          kotak.dataset.helaian = i;
          kotak.onchange = lukisPratonton;
          const jumlah = tambah(h.rekod), beza = h.dalamFail !== null && h.dalamFail !== jumlah;
          teks.append(el('b', '', h.nama), el('small', '', `${bulanDi(h)} · ${h.rekod.length} ${t('rekod')} · RM ${rm(jumlah)}${beza ? ` · ⚠ ${t('dalam fail')} RM ${rm(h.dalamFail)}` : ''}${h.tidakLengkap ? ` · ${h.tidakLengkap} ${t('baris tidak lengkap dilangkau')}` : ''}`));
          label.append(kotak, teks);
          return label;
        }));
        pasangPilih('iKategori', 'iBank');
        jQuery('#iKategori, #iBank').on('change', lukisPratonton);
        lukisPratonton();
      },
      preConfirm: () => !dipilih().length ? Swal.showValidationMessage(t('Tiada rekod dipilih.')) : dipilih().some(x => !x.data.kategori) ? Swal.showValidationMessage(t('Pilih kategori untuk rekod tanpa kategori.')) : dipilih(),
      showCancelButton: true, confirmButtonText: t('Sahkan import'), cancelButtonText: t('Batal'),
    });
    if (!hasil.isConfirmed) return;
    masukkanImport(hasil.value);
    bulan = hasil.value.map(x => x.data.tarikh.slice(0, 7)).sort().pop();
    lukis();
    toast(`${hasil.value.length} ${t('rekod diimport')}`);
  }

  async function importExcel(failExcel) {
    dialog({title: t('Membaca fail'), allowOutsideClick: false, showConfirmButton: false, didOpen: () => Swal.showLoading()});
    let helaian;
    try {
      await muat('https://cdn.jsdelivr.net/npm/exceljs@4.4.0/dist/exceljs.min.js');
      const buku = new ExcelJS.Workbook();
      await buku.xlsx.load(await failExcel.arrayBuffer());
      helaian = buku.worksheets.map(bacaHelaian).filter(h => h.rekod.length);
    } catch (e) {
      console.error(e.message);
      return dialog({icon: 'error', title: t('Tidak dapat membaca fail ini.')});
    }
    if (!helaian.length) return dialog({icon: 'info', title: t('Tiada rekod ditemui. Pastikan fail mengikut susun atur templat.')});
    await semakImport(helaian);
  }
  $('importExcel').onclick = () => $('failImport').click();
  $('failImport').onchange = () => {
    const f = $('failImport').files[0];
    $('failImport').value = '';
    if (f) importExcel(f);
  };

  async function halaman(nama) {
    if (document.body.classList.contains('adding')) tutupBorang();
    const perluMuat = bulanPerlu(nama, bulan).some(belumDimuat);
    if (perluMuat && !await pastikanDimuat(nama, bulan)) return;
    document.querySelector('.bulan').hidden = nama === 'Tetapan';
    $('amaranBulan').hidden = nama === 'Tetapan' || bulan === BULAN_INI;
    for (const h of ['Utama', 'Komitmen', 'Tuntutan', 'Laporan', 'Tetapan']) {
      $('halaman' + h).hidden = h !== nama;
      $('nav' + h).classList.toggle('on', h === nama);
    }
    $('keAtas').parentElement.scrollTop = 0;
    if (perluMuat) lukis();
  }
  const kawasan = $('keAtas').parentElement;
  kawasan.addEventListener('scroll', () => $('keAtas').hidden = kawasan.scrollTop < 200);
  $('keAtas').onclick = () => kawasan.scrollTo({top: 0, behavior: 'smooth'});
  // Setiap kali pengguna menukar halaman, data terkini diambil daripada Drive
  async function pergiHalaman(nama) {
    if (document.body.classList.contains('adding')) tutupBorang();
    if (sedia && token && navigator.onLine) {
      dialog({title: t('Memuatkan data'), allowOutsideClick: false, allowEscapeKey: false, showConfirmButton: false, didOpen: () => Swal.showLoading()});
      try {
        await segarData(() => bulanPerlu(nama, bulan));
        Swal.close();
      } catch (e) {
        console.error(e.message);
        if (e.status === 401) { luputSesi(); paparStatus('tamat'); }
        Swal.close();
        toast(t('Tidak dapat memuatkan data terkini'), 'warning');
      }
    }
    await halaman(nama);
    lukis();
  }
  $('navUtama').onclick = () => pergiHalaman('Utama');
  $('navKomitmen').onclick = $('peringatan').onclick = () => pergiHalaman('Komitmen');
  $('navLaporan').onclick = () => pergiHalaman('Laporan');
  $('navTuntutan').onclick = () => pergiHalaman('Tuntutan');
  $('navTetapan').onclick = () => pergiHalaman('Tetapan');
  $('kembali').onclick = () => pergiHalaman('Utama');
  $('buka').onclick = () => bukaBorang();
  $('tutup').onclick = tutupBorang;
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && !e.defaultPrevented && !Swal.isVisible() && document.body.classList.contains('adding')) tutupBorang();
  });
  $('simpan').onclick = () => simpan(true);
  $('lagi').onclick = () => simpan(false);
  // Ctrl+Enter (⌘ pada Mac) simpan; dengan Shift, simpan dan tambah lagi. Ditangkap awal supaya Enter biasa dalam medan tidak turut berjalan.
  $('simpan').title = 'Ctrl+Enter';
  $('lagi').title = 'Ctrl+Shift+Enter';
  document.addEventListener('keydown', e => {
    if (e.key !== 'Enter' || !(e.ctrlKey || e.metaKey) || !document.body.classList.contains('adding')) return;
    if (Swal.isVisible() && !Swal.getPopup().classList.contains('swal2-toast')) return;  // dialog sedang dibuka
    e.preventDefault();
    e.stopPropagation();
    if (e.repeat) return;  // elak rekod berganda bila kekunci ditahan
    const tambahLagi = e.shiftKey && !edit;
    const sebelum = rekod.length;
    simpan(!tambahLagi);
    if (tambahLagi && rekod.length > sebelum) fokusMula();
  }, true);
  document.querySelectorAll('.soon').forEach(b => b.onclick = () => toast(t('Belum dibina dalam lakaran ini'), 'info'));
  $('bahasa').onclick = () => {
    bahasa = bahasa === 'en' ? 'ms' : 'en';
    localStorage.setItem('duitku-bahasa', bahasa);
    terjemah();
    segarResit();
    segarLokasi();
    lukis();
  };

  pasangTarikh($('tarikh'));
  pasangTapis();
  pasangBorangPilih();
  terjemah();
  segarResit();
  lukis();
  pasangLogMasuk();
  if ('serviceWorker' in navigator && location.protocol !== 'file:') navigator.serviceWorker.register('sw.js');
