// Log masuk Google dan simpanan dalam Google Drive pengguna.
// Skop drive.file: aplikasi hanya boleh capai fail yang ia sendiri cipta.
// Berkongsi pemboleh ubah global (rekod, komitmen, KATEGORI, KESAN, AWAL) dengan index.html.

// Client ID bukan rahsia. Client Secret tidak digunakan dan tidak boleh diletakkan di sini.
const CLIENT_ID = '446443330459-4e61oc40f4ehke4r1qp27lmrt6udauj0.apps.googleusercontent.com';
const SKOP_DRIVE = 'https://www.googleapis.com/auth/drive.file';
const API = 'https://www.googleapis.com/drive/v3/files';
const MUAT_NAIK = 'https://www.googleapis.com/upload/drive/v3/files';
const JENIS_FOLDER = 'application/vnd.google-apps.folder';

let token = null;          // token Google sah sekitar sejam; disimpan pada peranti supaya kekal log masuk
let emelPengguna = '';
let sedia = false;         // hanya benar selepas data berjaya dimuatkan
let belumSimpan = false;
let pemasa = null;
let rantaian = Promise.resolve();
let idUtama = null, idData = null, idResit = null;
const fail = {};           // nama -> {id, version, asas}
const folder = {};         // lokasi resit -> id
let resitDirujuk = new Set();

// ---------- Sesi log masuk ----------
const KUNCI_SESI = 'duitku-sesi';
const bacaSesi = () => { try { return JSON.parse(localStorage.getItem(KUNCI_SESI)); } catch { return null; } };
function simpanSesi(jawapan) {
  token = jawapan.access_token;
  localStorage.setItem(KUNCI_SESI, JSON.stringify({emel: emelPengguna, token, tamat: Date.now() + (Number(jawapan.expires_in) || 3600) * 1000}));
}
// Token tamat: buang token, tetapi ingat akaun untuk sambung dengan satu ketikan
function luputSesi() {
  token = null;
  const sesi = bacaSesi();
  if (sesi) localStorage.setItem(KUNCI_SESI, JSON.stringify({emel: sesi.emel}));
}

// ---------- Drive API ----------
async function api(url, pilihan = {}) {
  const res = await fetch(url, {...pilihan, headers: {Authorization: 'Bearer ' + token, ...pilihan.headers}});
  if (!res.ok) throw Object.assign(new Error('Drive ' + res.status), {status: res.status});
  return res;
}
const apiJson = async (url, pilihan) => (await api(url, pilihan)).json();
const badanJson = objek => ({headers: {'Content-Type': 'application/json'}, body: JSON.stringify(objek)});
const petik = teks => teks.replace(/\\/g, '\\\\').replace(/'/g, "\\'");

async function senaraiFail(q) {
  const semua = [];
  let halamanSeterusnya = '';
  do {
    const jawapan = await apiJson(`${API}?${new URLSearchParams({q: q + ' and trashed=false', fields: 'nextPageToken,files(id,name,version)', pageSize: 1000, pageToken: halamanSeterusnya})}`);
    semua.push(...jawapan.files);
    halamanSeterusnya = jawapan.nextPageToken || '';
  } while (halamanSeterusnya);
  return semua;
}
async function cariAtauCiptaFolder(nama, induk) {
  const ada = await senaraiFail(`name='${petik(nama)}' and '${induk}' in parents and mimeType='${JENIS_FOLDER}'`);
  if (ada.length) return ada[0].id;
  return (await apiJson(API, {method: 'POST', ...badanJson({name: nama, mimeType: JENIS_FOLDER, parents: [induk]})})).id;
}
function ciptaFail(nama, induk, isi) {
  const sempadan = 'duitku' + crypto.randomUUID();
  const badan = new Blob([
    `--${sempadan}\r\nContent-Type: application/json; charset=UTF-8\r\n\r\n${JSON.stringify({name: nama, parents: [induk]})}\r\n`,
    `--${sempadan}\r\nContent-Type: ${isi.type || 'application/octet-stream'}\r\n\r\n`, isi, `\r\n--${sempadan}--`,
  ]);
  return apiJson(`${MUAT_NAIK}?uploadType=multipart&fields=id,version`, {method: 'POST', headers: {'Content-Type': `multipart/related; boundary=${sempadan}`}, body: badan});
}
const muatTurunResit = async id => (await api(`${API}/${id}?alt=media`)).blob();

// ---------- Bentuk data ----------
const tanpaFail = ({fail: _, ...r}) => r;
const namaData = b => b + '.json';
const isiTetapan = () => JSON.stringify({kategori: KATEGORI, tidakAktif: TIDAK_AKTIF, kesan: KESAN, awal: AWAL, bankKategori: BANK_KATEGORI, komitmen});
const isiBulan = b => JSON.stringify({rekod: rekod.filter(r => r.tarikh.startsWith(b)).map(tanpaFail)});
// Kandungan tetapan.json disahkan bentuknya sebelum digunakan
const namaSah = n => typeof n === 'string' && n !== '' && !(n in {});
const petaSah = (objek, sah) => Object.fromEntries(Object.entries(objek || {}).filter(([k, v]) => namaSah(k) && sah(v)));
function pasangTetapan(d) {
  KATEGORI = d.kategori.filter(namaSah);
  TIDAK_AKTIF = (d.tidakAktif || []).filter(namaSah);
  KESAN = petaSah(d.kesan, v => ['tolak', 'tambah', 'pindah'].includes(v));
  AWAL = petaSah(d.awal, Number.isFinite);
  BANK_KATEGORI = petaSah(d.bankKategori, namaSah);
  komitmen = Array.isArray(d.komitmen) ? d.komitmen : [];
}

// Gabungan bila peranti lain sudah mengubah fail yang sama: perubahan di sini diutamakan
function gabungRekod(asas, sini, sana) {
  const lama = new Map(asas.map(r => [r.id, JSON.stringify(r)]));
  const tempatan = new Map(sini.map(r => [r.id, r]));
  const hasil = new Map(sana.map(r => [r.id, r]));
  for (const id of lama.keys()) if (!tempatan.has(id)) hasil.delete(id);
  for (const [id, r] of tempatan) if (lama.get(id) !== JSON.stringify(r)) hasil.set(id, r);
  return [...hasil.values()];
}
function gabungTetapan(asas, sini, sana) {
  return Object.fromEntries(Object.keys(sini).map(k => [k, JSON.stringify(sini[k]) !== JSON.stringify(asas[k]) ? sini[k] : sana[k]]));
}

// ---------- Muat ----------
// Hanya fail bulan yang diperlukan dimuat turun. Fail lain disenaraikan sahaja (asas belum ada).
const bulanFail = () => Object.keys(fail).filter(n => n !== 'tetapan.json').map(n => n.slice(0, 7));
const belumDimuat = b => !!fail[namaData(b)] && fail[namaData(b)].asas === undefined;
const sedangMuat = {};
function muatBulan(senaraiBulan) {
  return Promise.all(senaraiBulan.filter(belumDimuat).map(b => sedangMuat[b] ||= (async () => {
    const maklumat = fail[namaData(b)];
    const d = await apiJson(`${API}/${maklumat.id}?alt=media`);
    const ada = new Set(rekod.map(r => r.id));  // rekod baharu yang belum disimpan dikekalkan
    rekod = rekod.concat(d.rekod.filter(r => !ada.has(r.id)));
    maklumat.asas = JSON.stringify(d);
    for (const r of d.rekod) if (r.resitId) resitDirujuk.add(r.resitId);
  })().finally(() => delete sedangMuat[b])));
}

async function muatData() {
  idUtama = await cariAtauCiptaFolder('DuitKu', 'root');
  [idData, idResit] = await Promise.all([cariAtauCiptaFolder('data', idUtama), cariAtauCiptaFolder('resit', idUtama)]);
  const [[tetapan], senaraiData] = await Promise.all([senaraiFail(`name='tetapan.json' and '${idUtama}' in parents`), senaraiFail(`'${idData}' in parents`)]);
  if (tetapan) {
    const d = await apiJson(`${API}/${tetapan.id}?alt=media`);
    pasangTetapan(d);
    fail['tetapan.json'] = {id: tetapan.id, version: tetapan.version, asas: isiTetapan()};
  }
  for (const f of senaraiData) if (/^\d{4}-\d{2}\.json$/.test(f.name)) fail[f.name] = {id: f.id, version: f.version};
  rekod = [];
  resitDirujuk = new Set();
  await muatBulan([BULAN_INI, anjakBulan(BULAN_INI, -1)]);  // bulan lalu: komitmen yang dibayar awal
}

// Ambil perubahan terkini daripada Drive (cth. dibuat pada peranti lain). Hanya fail yang versinya berubah dimuat turun semula.
async function segarData(bulanDiperlukan) {
  await rantaian;
  if (adaPerubahan()) await simpanSekarang();
  if (adaPerubahan()) return;  // masih ada yang belum disimpan: jangan timpa data pada peranti
  const [[tetapan], senaraiData] = await Promise.all([senaraiFail(`name='tetapan.json' and '${idUtama}' in parents`), senaraiFail(`'${idData}' in parents`)]);
  if (tetapan && tetapan.version !== fail['tetapan.json']?.version) {
    pasangTetapan(await apiJson(`${API}/${tetapan.id}?alt=media`));
    fail['tetapan.json'] = {id: tetapan.id, version: tetapan.version, asas: isiTetapan()};
  }
  const jauh = new Map(senaraiData.filter(f => /^\d{4}-\d{2}\.json$/.test(f.name)).map(f => [f.name, f]));
  const muatSemula = [];
  for (const nama of new Set([...jauh.keys(), ...bulanFail().map(namaData)])) {
    const baharu = jauh.get(nama), lama = fail[nama], b = nama.slice(0, 7);
    if (baharu && lama && baharu.version === lama.version) continue;
    if (lama?.asas !== undefined) {
      // Buang data lama bulan itu. Resitnya turut dikeluarkan daripada senarai supaya tidak dianggap dipadam.
      for (const r of JSON.parse(lama.asas).rekod) if (r.resitId) resitDirujuk.delete(r.resitId);
      rekod = rekod.filter(r => !r.tarikh.startsWith(b));
      muatSemula.push(b);
    }
    if (baharu) fail[nama] = {id: baharu.id, version: baharu.version};
    else delete fail[nama];
  }
  await muatBulan([...new Set([...muatSemula, ...bulanDiperlukan()])]);
}

// ---------- Simpan ----------
async function folderResit(lokasi) {
  if (folder[lokasi]) return folder[lokasi];
  const [b, kategori] = lokasi.split('/');
  folder[b] ||= await cariAtauCiptaFolder(b, idResit);
  return folder[lokasi] = await cariAtauCiptaFolder(kategori, folder[b]);
}

async function selaraskanResit() {
  for (const r of rekod) {
    const lokasi = `${r.tarikh.slice(0, 7)}/${r.kategori}`;
    if (r.fail && !r.resitId) {
      const induk = await folderResit(lokasi);
      const hujung = r.resit.includes('.') ? r.resit.split('.').pop() : 'jpg';
      const {id} = await ciptaFail(`${r.tarikh}_${(r.sen / 100).toFixed(2)}_${r.id.slice(0, 4)}.${hujung}`, induk, r.fail);
      Object.assign(r, {resitId: id, resitInduk: induk, resitLokasi: lokasi});
    } else if (r.resitId && r.resitLokasi !== lokasi) {
      const induk = await folderResit(lokasi);
      await api(`${API}/${r.resitId}?${new URLSearchParams({addParents: induk, removeParents: r.resitInduk})}`, {method: 'PATCH', ...badanJson({})});
      Object.assign(r, {resitInduk: induk, resitLokasi: lokasi});
    }
  }
}

async function tulis(nama, induk, isiSemasa, gabung) {
  const maklumat = fail[nama];
  let isi = isiSemasa();
  if (maklumat?.asas === isi) return;
  if (!maklumat) {
    if (nama !== 'tetapan.json' && isi === '{"rekod":[]}') return;
    const {id, version} = await ciptaFail(nama, induk, new Blob([isi], {type: 'application/json'}));
    fail[nama] = {id, version, asas: isi};
    return;
  }
  const jauh = await apiJson(`${API}/${maklumat.id}?fields=version`);
  if (jauh.version !== maklumat.version) {
    gabung(JSON.parse(maklumat.asas), await apiJson(`${API}/${maklumat.id}?alt=media`));
    isi = isiSemasa();
    lukis();
  }
  const {version} = await apiJson(`${MUAT_NAIK}/${maklumat.id}?uploadType=media&fields=version`, {method: 'PATCH', headers: {'Content-Type': 'application/json'}, body: isi});
  Object.assign(maklumat, {version, asas: isi});
}

async function selaraskan() {
  for (const r of rekod) r.id ||= crypto.randomUUID();
  // Bulan yang menerima rekod baharu dimuatkan dahulu, supaya rekod lama dalam fail itu tidak hilang
  const tambahan = [...new Set(rekod.map(r => r.tarikh.slice(0, 7)))].filter(belumDimuat);
  if (tambahan.length) { await muatBulan(tambahan); lukis(); }
  await selaraskanResit();
  await tulis('tetapan.json', idUtama, isiTetapan, (asas, sana) => pasangTetapan(gabungTetapan(asas, JSON.parse(isiTetapan()), sana)));
  const bulanSemua = new Set([...rekod.map(r => r.tarikh.slice(0, 7)), ...Object.keys(fail).filter(n => n !== 'tetapan.json').map(n => n.slice(0, 7))]);
  for (const b of bulanSemua) {
    if (belumDimuat(b)) continue;
    await tulis(namaData(b), idData, () => isiBulan(b), (asas, sana) => {
      const sini = JSON.parse(isiBulan(b)).rekod;
      const asal = new Map(rekod.map(r => [r.id, r]));
      const hasil = gabungRekod(asas.rekod, sini, sana.rekod).map(r => ({...r, fail: asal.get(r.id)?.fail}));
      rekod = rekod.filter(r => !r.tarikh.startsWith(b)).concat(hasil);
    });
  }
  // Resit yang tidak lagi dirujuk dihantar ke Trash, hanya selepas data berjaya disimpan
  const kini = new Set(rekod.map(r => r.resitId).filter(Boolean));
  for (const id of resitDirujuk) if (!kini.has(id)) await api(`${API}/${id}`, {method: 'PATCH', ...badanJson({trashed: true})}).catch(e => { if (e.status !== 404) throw e; });
  resitDirujuk = kini;
}

function paparStatus(keadaan) {
  const teks = {simpan: '⏳ ' + t('Menyimpan'), siap: '✓ ' + t('Disimpan'), gagal: '⚠ ' + t('Cuba lagi'), tamat: '⚠ ' + t('Sesi tamat')};
  $('statusSimpan').textContent = sedia ? teks[keadaan] : '';
  $('statusSimpan').dataset.keadaan = keadaan;
}

function simpanSekarang() {
  clearTimeout(pemasa);
  rantaian = rantaian.then(async () => {
    if (!sedia || !token) return;
    belumSimpan = false;
    paparStatus('simpan');
    try {
      await selaraskan();
      paparStatus(belumSimpan ? 'simpan' : 'siap');
      simpanPeti();  // yang sudah sampai ke Drive dibuang daripada peti
    } catch (e) {
      console.error(e.message);
      belumSimpan = true;
      if (e.status === 401) luputSesi();
      paparStatus(e.status === 401 ? 'tamat' : 'gagal');
    }
  });
  return rantaian;
}
// ----- DIKOMEN: simpan senyap di belakang (versi lama) -----
// Untuk membukanya semula: nyahkomen blok ini, dan buang jadualSimpan() baharu di bawah serta semakan adaPerubahan() dalam toast() (index.html).
/*
// Dipanggil setiap kali paparan dilukis semula; hanya fail yang berubah dimuat naik
function jadualSimpan() {
  if (!sedia) return;
  belumSimpan = true;
  clearTimeout(pemasa);
  if (token) pemasa = setTimeout(simpanSekarang, 600);
  else paparStatus('tamat');
}
*/

// Ada apa-apa yang belum sampai ke Google Drive?
function adaPerubahan() {
  if (!sedia) return false;
  if (rekod.some(r => !r.id || (r.fail && !r.resitId) || (r.resitId && r.resitLokasi !== `${r.tarikh.slice(0, 7)}/${r.kategori}`))) return true;
  if (fail['tetapan.json']?.asas !== isiTetapan()) return true;
  const bulanSemua = new Set([...rekod.map(r => r.tarikh.slice(0, 7)), ...Object.keys(fail).filter(n => n !== 'tetapan.json').map(n => n.slice(0, 7))]);
  for (const b of bulanSemua) {
    if (belumDimuat(b)) {
      if (rekod.some(r => r.tarikh.startsWith(b))) return true;  // rekod baharu dalam bulan yang belum dimuatkan
      continue;
    }
    const maklumat = fail[namaData(b)], isi = isiBulan(b);
    if (maklumat ? maklumat.asas !== isi : isi !== '{"rekod":[]}') return true;
  }
  const kini = new Set(rekod.map(r => r.resitId).filter(Boolean));
  return [...resitDirujuk].some(id => !kini.has(id));
}

let sedangPapar = false, mesejSiap = '';  // mesejSiap: toast yang ditangguhkan sehingga benar-benar disimpan
// Dipanggil setiap kali paparan dilukis semula; hanya bertindak bila ada perubahan
function jadualSimpan() {
  simpanPeti();
  if (!sedia || !adaPerubahan()) return;
  belumSimpan = true;
  clearTimeout(pemasa);
  if (!navigator.onLine) { paparStatus('gagal'); return segarPeti(); }
  pemasa = setTimeout(simpanDenganLoading, 0);
}
// Skrin ditahan dengan loading sehingga Google Drive mengesahkan simpanan
async function simpanDenganLoading() {
  if (sedangPapar) return;
  sedangPapar = true;
  const keadaan = () => $('statusSimpan').dataset.keadaan;
  if (token) {
    const mula = Date.now(), terlaluLama = () => Date.now() - mula > 20000;  // selepas 20 saat boleh ditutup
    dialog({title: t('Menyimpan ke Google Drive'), text: t('Sila tunggu, jangan tutup aplikasi.'), showConfirmButton: false, allowOutsideClick: terlaluLama, allowEscapeKey: terlaluLama, didOpen: () => Swal.showLoading()});
    do await simpanSekarang(); while (token && keadaan() === 'simpan');  // termasuk perubahan yang berlaku semasa menyimpan
  } else paparStatus('tamat');
  sedangPapar = false;
  if (token && keadaan() === 'siap') {
    const mesej = mesejSiap || t('Disimpan');
    mesejSiap = '';
    return toast(mesej);
  }
  const tamat = !token;
  const jawab = await dialog({icon: 'warning', title: t('Belum disimpan ke Google Drive'), text: t(tamat ? 'Sesi tamat. Log masuk semula untuk menyimpan.' : 'Semak sambungan internet dan cuba lagi.'),
    showCancelButton: true, confirmButtonText: t(tamat ? 'Log masuk semula' : 'Cuba lagi'), cancelButtonText: t('Tutup'),
    preConfirm: () => { if (tamat) $('statusSimpan').click(); }});  // tetingkap Google mesti dibuka terus daripada ketikan
  if (jawab.isConfirmed && !tamat) simpanDenganLoading();
}

// ---------- Peti keluar: rekod baharu (teks sahaja) disimpan pada peranti sehingga sampai ke Drive ----------
let luarTalian = false;  // mod luar talian: hanya boleh tambah belanja, Drive tidak disentuh
const kunciPeti = () => 'duitku-peti-' + emelPengguna;
const kunciBorang = () => 'duitku-borang-' + emelPengguna;
const bacaSimpanan = k => { try { return JSON.parse(localStorage.getItem(k)); } catch { return null; } };
const bacaPeti = () => bacaSimpanan(kunciPeti()) || [];
const rekodDrive = () => Object.values(fail).flatMap(f => (f.asas && JSON.parse(f.asas).rekod) || []);

function simpanPeti() {
  if (!emelPengguna || (!sedia && !luarTalian)) return;
  let baharu = rekod;
  if (sedia) {
    for (const r of rekod) r.id ||= crypto.randomUUID();
    const diDrive = new Set(rekodDrive().map(r => r.id));
    baharu = rekod.filter(r => !diDrive.has(r.id));
    // Senarai untuk mengisi borang semasa tiada internet (tanpa amaun atau baki)
    localStorage.setItem(kunciBorang(), JSON.stringify({kategori: KATEGORI, tidakAktif: TIDAK_AKTIF, kesan: KESAN, bank: Object.keys(AWAL), bankKategori: BANK_KATEGORI}));
  }
  // Gambar resit tidak disimpan dalam peti
  if (baharu.length) localStorage.setItem(kunciPeti(), JSON.stringify(baharu.map(({fail: _, ...r}) => r.resitId ? r : {...r, resit: ''})));
  else localStorage.removeItem(kunciPeti());
  segarPeti();
}

// Benar jika semua yang belum dihantar ialah rekod teks baharu (selamat walaupun aplikasi ditutup)
function hanyaRekodBaharu() {
  if (luarTalian) return true;
  if (fail['tetapan.json']?.asas !== isiTetapan() || rekod.some(r => r.fail && !r.resitId)) return false;
  const kini = new Map(rekod.map(r => [r.id, JSON.stringify(tanpaFail(r))]));
  return rekodDrive().every(r => kini.get(r.id) === JSON.stringify(r));
}

function segarPeti() {
  const bilangan = emelPengguna ? bacaPeti().length : 0;
  $('petiInfo').hidden = !(luarTalian || (!navigator.onLine && (bilangan || belumSimpan)));
  $('petiInfo').firstElementChild.textContent = `${t(navigator.onLine ? 'Talian sudah ada' : 'Tiada internet')} · ${bilangan} ${t('rekod belum dihantar')}`;
  $('petiHantar').textContent = t('Hantar sekarang');
  $('petiHantar').hidden = !navigator.onLine;
}

function masukLuarTalian(emel) {
  emelPengguna = emel;
  const borang = bacaSimpanan(kunciBorang());
  if (!borang) return false;  // peranti ini belum pernah memuatkan data
  sedia = false;
  pasangTetapan({...borang, awal: Object.fromEntries(borang.bank.map(b => [b, 0]))});
  luarTalian = true;
  rekod = bacaPeti();
  belumSimpan = rekod.length > 0;
  document.body.classList.remove('keluar');
  document.body.classList.add('luartalian');
  halaman('Utama');
  lukis();
  return true;
}

// ---------- Log masuk ----------
function pasangLogMasuk() {
  Object.assign(EN, {
    'Padam akaun & data?': 'Delete account & data?', 'Semua rekod dan resit DuitKu akan dipindahkan ke Trash Google Drive. Muat turun Excel dahulu jika anda masih memerlukannya.': 'All DuitKu records and receipts will be moved to Google Drive Trash. Download the Excel first if you still need them.',
    'Ya, padam semua data saya': 'Yes, delete all my data', 'Memadam data anda': 'Deleting your data', 'Data tidak dapat dipadam': 'Your data could not be deleted',
    'Data anda telah dipadam': 'Your data has been deleted', 'Folder DuitKu berada dalam Trash Google Drive. Kosongkan Trash untuk memadamnya terus.': 'The DuitKu folder is in Google Drive Trash. Empty the Trash to delete it for good.',
    'Menyimpan ke Google Drive': 'Saving to Google Drive', 'Sila tunggu, jangan tutup aplikasi.': 'Please wait, do not close the app.',
    'Belum disimpan ke Google Drive': 'Not saved to Google Drive yet', 'Sesi tamat. Log masuk semula untuk menyimpan.': 'Session expired. Sign in again to save.',
    'Semak sambungan internet dan cuba lagi.': 'Check your internet connection and try again.', 'Log masuk semula': 'Sign in again', 'Tutup': 'Close',
    'Talian sudah ada': 'Back online', 'Tiada internet': 'No internet', 'rekod belum dihantar': 'records not sent yet', 'Hantar sekarang': 'Send now',
    'Ketik "Hantar sekarang" untuk log masuk semula.': 'Tap "Send now" to sign in again.',
    'Disimpan pada peranti': 'Saved on this device', 'Tiada internet: belum disimpan, jangan tutup aplikasi': 'No internet: not saved yet, keep the app open',
    'Menyimpan': 'Saving', 'Cuba lagi': 'Retry', 'Sesi tamat': 'Session expired', 'Memuatkan data anda': 'Loading your data',
    'Gagal memuatkan data': 'Could not load your data', 'Semak internet dan pastikan Google Drive API sudah dihidupkan.': 'Check your internet and make sure the Google Drive API is enabled.',
    'Kebenaran Drive diperlukan untuk menyimpan rekod anda.': 'Drive permission is needed to save your records.',
    'Teruskan sebagai': 'Continue as', 'Guna akaun lain': 'Use another account',
    'Perubahan belum disimpan. Log keluar juga?': 'Changes are not saved yet. Sign out anyway?', 'Buka resit': 'Open receipt',
  });
  let klien = null, selepasToken = null;

  // DuitKu tiada akaun sendiri: "padam akaun" bermaksud data di Drive dipindahkan ke Trash, akses dibuang, peranti dibersihkan
  async function padamAkaun() {
    if (!token) return $('statusSimpan').click();  // sesi tamat: log masuk semula dahulu
    const jawab = await dialog({
      icon: 'warning', title: t('Padam akaun & data?'),
      text: t('Semua rekod dan resit DuitKu akan dipindahkan ke Trash Google Drive. Muat turun Excel dahulu jika anda masih memerlukannya.'),
      input: 'checkbox', inputPlaceholder: t('Ya, padam semua data saya'), inputValidator: v => v ? undefined : t('Tandakan kotak untuk teruskan.'),
      showCancelButton: true, confirmButtonText: t('Padam'), cancelButtonText: t('Batal'),
    });
    if (!jawab.isConfirmed) return;
    dialog({title: t('Memadam data anda'), text: t('Sila tunggu, jangan tutup aplikasi.'), allowOutsideClick: false, allowEscapeKey: false, showConfirmButton: false, didOpen: () => Swal.showLoading()});
    sedia = false;  // hentikan simpanan automatik supaya folder tidak dicipta semula
    clearTimeout(pemasa);
    try {
      await rantaian;  // tunggu simpanan yang sedang berjalan
      const folderDuitKu = new Set([idUtama, ...(await senaraiFail(`name='DuitKu' and 'root' in parents`)).map(f => f.id)]);
      for (const id of folderDuitKu) await api(`${API}/${id}`, {method: 'PATCH', ...badanJson({trashed: true})});
    } catch (e) {
      console.error(e.message);
      sedia = true;
      if (e.status === 401) luputSesi();
      return dialog({icon: 'error', title: t('Data tidak dapat dipadam'), text: t('Semak sambungan internet dan cuba lagi.')});
    }
    belumSimpan = false;
    await new Promise(siap => { setTimeout(siap, 3000); window.google?.accounts?.oauth2?.revoke(token, siap); });
    Object.keys(localStorage).filter(k => k.startsWith('duitku-')).forEach(k => localStorage.removeItem(k));
    await dialog({icon: 'success', title: t('Data anda telah dipadam'), text: t('Folder DuitKu berada dalam Trash Google Drive. Kosongkan Trash untuk memadamnya terus.'), allowOutsideClick: false});
    location.reload();
  }
  const gagalMasuk = teks => dialog({icon: 'error', title: t('Log masuk gagal'), text: t(teks)});

  function mintaToken(seterusnya, pilihan) {
    if (!window.google?.accounts?.oauth2) return gagalMasuk('Perkhidmatan Google belum dimuatkan. Semak internet dan muat semula halaman.');
    selepasToken = seterusnya;
    klien ||= google.accounts.oauth2.initTokenClient({
      client_id: CLIENT_ID, scope: 'openid email ' + SKOP_DRIVE,
      callback: j => selepasToken(j),
      error_callback: ralat => { if (ralat.type !== 'popup_closed') gagalMasuk('Benarkan tetingkap pop-up, kemudian cuba lagi.'); },
    });
    klien.requestAccessToken(pilihan);
  }

  async function selesaiMasuk(jawapan) {
    if (jawapan.error) return gagalMasuk('Sila cuba sekali lagi.');
    let profil;
    try {
      const res = await fetch('https://www.googleapis.com/oauth2/v3/userinfo', {headers: {Authorization: 'Bearer ' + jawapan.access_token}});
      if (!res.ok) throw new Error(res.status);
      profil = await res.json();
    } catch { return gagalMasuk('Sila cuba sekali lagi.'); }
    if (profil.email_verified !== true || !/@gmail\.com$/i.test(profil.email || '')) {
      google.accounts.oauth2.revoke(jawapan.access_token);
      return dialog({icon: 'error', title: t('Akaun tidak dibenarkan'), text: t('Hanya akaun Gmail boleh digunakan.')});
    }
    if (!(jawapan.scope || '').includes(SKOP_DRIVE)) return gagalMasuk('Kebenaran Drive diperlukan untuk menyimpan rekod anda.');
    emelPengguna = profil.email;
    simpanSesi(jawapan);
    await bukaAplikasi();
  }

  async function bukaAplikasi() {
    const tadiLuarTalian = luarTalian;
    luarTalian = false;
    sedia = false;
    document.body.classList.remove('luartalian');
    dialog({title: t('Memuatkan data anda'), allowOutsideClick: false, showConfirmButton: false, didOpen: () => Swal.showLoading()});
    try {
      await muatData();
      // Rekod dalam peti dicantumkan; yang sudah ada di Drive tidak digandakan
      const tertunda = bacaPeti();
      if (tertunda.length) {
        await muatBulan([...new Set(tertunda.map(r => r.tarikh.slice(0, 7)))]);
        const ada = new Set(rekod.map(r => r.id));
        rekod = rekod.concat(tertunda.filter(r => !ada.has(r.id)));
      }
    } catch (e) {
      console.error(e.message);
      if (e.status === 401) luputSesi();
      if ((!e.status || tadiLuarTalian) && masukLuarTalian(emelPengguna)) {
        if (e.status === 401) return dialog({icon: 'info', title: t('Sesi tamat'), text: t('Ketik "Hantar sekarang" untuk log masuk semula.')});
        return Swal.close();
      }
      token = null;
      labelMasuk();
      return dialog({icon: 'error', title: t('Gagal memuatkan data'), text: t('Semak internet dan pastikan Google Drive API sudah dihidupkan.')});
    }
    Swal.close();
    sedia = true;
    document.body.classList.remove('keluar');
    $('emelAkaun').textContent = emelPengguna;
    halaman('Utama');
    lukis();
  }

  // Akaun yang diingati: sambung tanpa memilih akaun semula
  function labelMasuk() {
    const emel = bacaSesi()?.emel;
    $('masuk').textContent = emel ? `${t('Teruskan sebagai')} ${emel}` : t('Log masuk dengan Google');
    $('akaunLain').hidden = !emel;
    $('akaunLain').textContent = t('Guna akaun lain');
    $('bahasaMasuk').textContent = $('bahasa').textContent;
  }
  $('masuk').onclick = () => {
    const emel = bacaSesi()?.emel;
    if (!navigator.onLine && emel && masukLuarTalian(emel)) return;
    mintaToken(selesaiMasuk, emel ? {prompt: '', login_hint: emel} : {prompt: 'select_account'});
  };
  $('akaunLain').onclick = () => mintaToken(selesaiMasuk, {prompt: 'select_account'});
  $('statusSimpan').onclick = () => {
    if (token) return simpanDenganLoading();
    mintaToken(j => {
      if (j.error) return;
      simpanSesi(j);
      simpanDenganLoading();
    }, {prompt: '', login_hint: emelPengguna});
  };
  $('keluarAkaun').onclick = async () => {
    const jawab = await dialog({icon: 'question', title: t('Log keluar?'), showCancelButton: true, confirmButtonText: t('Log keluar'), cancelButtonText: t('Batal')});
    if (!jawab.isConfirmed) return;
    await simpanSekarang();
    if (belumSimpan) {
      const pasti = await dialog({icon: 'warning', title: t('Perubahan belum disimpan. Log keluar juga?'), showCancelButton: true, confirmButtonText: t('Log keluar'), cancelButtonText: t('Batal')});
      if (!pasti.isConfirmed) return;
      belumSimpan = false;
    }
    localStorage.removeItem(kunciPeti());
    localStorage.removeItem(kunciBorang());
    localStorage.removeItem(KUNCI_SESI);
    location.reload();  // kosongkan semua data dalam memori
  };
  $('padamAkaun').onclick = padamAkaun;
  $('petiHantar').onclick = () => {
    if (!token) return mintaToken(selesaiMasuk, {prompt: '', login_hint: emelPengguna});  // tetingkap Google perlu ketikan
    if (luarTalian) return bukaAplikasi();
    simpanDenganLoading();
  };
  addEventListener('offline', segarPeti);
  addEventListener('online', () => {
    segarPeti();
    if (luarTalian) { if (token) bukaAplikasi(); }
    else if (belumSimpan) simpanDenganLoading();
  });
  $('bahasaMasuk').onclick = () => { $('bahasa').click(); labelMasuk(); };
  labelMasuk();
  addEventListener('beforeunload', e => { if (belumSimpan) e.preventDefault(); });
  localStorage.removeItem('duitku-masuk');  // tanda log masuk lama daripada lakaran
  const sesi = bacaSesi();
  if (sesi?.token && sesi.tamat - Date.now() > 60000) {
    token = sesi.token;
    emelPengguna = sesi.emel;
    bukaAplikasi();
  } else if (!navigator.onLine && sesi?.emel) masukLuarTalian(sesi.emel);
}
