// Interaksi Gutama. Satu file untuk semua halaman; tiap bagian hanya jalan
// kalau elemennya ada di halaman itu.
(() => {
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const rupiah = n => 'Rp' + Number(n).toLocaleString('id-ID');

  /* ---------- Pencarian di navbar dengan hasil langsung ---------- */
  // Tanpa JavaScript, ikon "Cari" tetap berupa link ke katalog.
  const hdr = $('header[data-cari]');
  const bukaCari = $('#buka-cari');
  const menuNav = $('header details');
  const sedangCari = () => hdr && hdr.dataset.cari === 'true';
  if (hdr && bukaCari) {
    const form = $('#form-cari');
    const input = $('#cari-atas');
    const hasil = $('#hasil-cari');
    const info = $('#info-cari');
    const data = JSON.parse($('#data-cari').textContent);
    const katalog = form.getAttribute('action');
    const esc = s => s.replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
    const kabari = () => document.dispatchEvent(new Event('navubah'));

    function buka() {
      if (menuNav) menuNav.open = false;
      hdr.dataset.cari = 'true';
      bukaCari.setAttribute('aria-expanded', 'true');
      input.focus(); tampilkan(); kabari();
    }
    function tutup(kembalikanFokus = true) {
      hdr.dataset.cari = 'false';
      bukaCari.setAttribute('aria-expanded', 'false');
      hasil.hidden = true; input.value = ''; info.textContent = '';
      kabari();
      if (kembalikanFokus) bukaCari.focus();
    }
    function tampilkan() {
      const kata = input.value.trim();
      if (!kata) { hasil.hidden = true; info.textContent = ''; return; }
      const kunci = kata.toLowerCase();
      const cocok = data.filter(p => `${p.n} ${p.k}`.toLowerCase().includes(kunci));
      if (!cocok.length) {
        hasil.innerHTML = `<div class="p-4 text-[15px]"><p>Belum ada produk yang cocok dengan “${esc(kata)}”. Coba kata lain.</p><a href="${katalog}" class="inline-flex min-h-11 items-center underline underline-offset-4 hover:no-underline">Lihat semua produk</a></div>`;
        info.textContent = 'Tidak ada produk yang cocok';
      } else {
        const baris = cocok.slice(0, 5).map(p =>
          `<li><a href="${p.u}" class="flex items-center gap-3 px-3 py-2 hover:bg-paper focus:bg-paper active:bg-line">` +
          `<img src="${p.f}" alt="" width="48" height="48" class="w-12 h-12 shrink-0 object-cover bg-paper">` +
          `<span class="flex-1 min-w-0"><span class="block truncate">${esc(p.n)}</span><span class="block text-sm text-muted">${esc(p.k)}</span></span>` +
          `<span class="text-[15px] shrink-0">${p.h}</span></a></li>`).join('');
        hasil.innerHTML = `<ul class="py-1">${baris}</ul><a href="${katalog}?q=${encodeURIComponent(kata)}" class="flex min-h-12 items-center px-3 border-t border-line text-[15px] underline underline-offset-4 hover:no-underline focus:bg-paper">Lihat semua hasil (${cocok.length})</a>`;
        info.textContent = `${cocok.length} produk cocok`;
      }
      hasil.hidden = false;
    }

    bukaCari.addEventListener('click', e => { e.preventDefault(); buka(); });
    $('#tutup-cari').addEventListener('click', () => tutup());
    input.addEventListener('input', tampilkan);
    // Panah bawah/atas berpindah di antara hasil
    const tautan = () => $$('a', hasil);
    input.addEventListener('keydown', e => {
      if (e.key === 'ArrowDown' && !hasil.hidden && tautan()[0]) { e.preventDefault(); tautan()[0].focus(); }
    });
    hasil.addEventListener('keydown', e => {
      const t = tautan(); const i = t.indexOf(document.activeElement);
      if (e.key === 'ArrowDown') { e.preventDefault(); (t[i + 1] || t[i]).focus(); }
      if (e.key === 'ArrowUp') { e.preventDefault(); if (i > 0) t[i - 1].focus(); else input.focus(); }
    });
    // Escape: tutup hasil dulu, tekan lagi untuk menutup pencarian
    document.addEventListener('keydown', e => {
      if (e.key !== 'Escape' || !sedangCari()) return;
      if (!hasil.hidden) { hasil.hidden = true; input.focus(); } else tutup();
    });
    document.addEventListener('click', e => {
      if (sedangCari() && !form.contains(e.target) && !bukaCari.contains(e.target)) tutup(false);
    });
    if (menuNav) menuNav.addEventListener('toggle', () => { if (menuNav.open && sedangCari()) tutup(false); });
  }

  /* ---------- Navbar beranda: transparan di atas hero, solid setelah lewat ---------- */
  const navT = $('header[data-transparan]');
  if (navT) {
    const hero = $('[data-hero]');
    const atur = () => {
      const lewat = !hero || window.scrollY > hero.offsetHeight - navT.offsetHeight - 8;
      const terbuka = (menuNav && menuNav.open) || sedangCari();
      navT.dataset.solid = String(lewat || terbuka);
    };
    addEventListener('scroll', atur, { passive: true });
    addEventListener('resize', atur);
    document.addEventListener('navubah', atur);
    if (menuNav) menuNav.addEventListener('toggle', atur);
    atur();
  }

  /* ---------- Dialog & panel (:target) bisa ditutup dengan Escape ---------- */
  let pemicuDialog = null;
  document.addEventListener('click', e => {
    const a = e.target.closest('a[href^="#"]');
    if (a && a.getAttribute('href').length > 1) pemicuDialog = a;
  });
  function tutupDialog() {
    location.hash = ''; // :target ikut kosong, dialog tertutup
    if (pemicuDialog) pemicuDialog.focus();
  }
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && $('.dialog:target')) { e.preventDefault(); tutupDialog(); }
  });
  $$('.dialog [data-tutup]').forEach(b => b.addEventListener('click', e => { e.preventDefault(); tutupDialog(); }));
  function fokusDialog() {
    const d = $('.dialog:target');
    if (d) { const f = $('input, select, textarea, button, a[href]', $('[role="dialog"], [role="alertdialog"]', d)); if (f) f.focus(); }
  }
  window.addEventListener('hashchange', fokusDialog);
  fokusDialog();

  /* ---------- Katalog: filter, urutan, pencarian ---------- */
  const grid = $('#grid-produk');
  if (grid) {
    const kartu = $$('[data-produk]', grid);
    const form = $('#form-filter');
    const params = new URLSearchParams(location.search);
    let q = (params.get('q') || '').trim();
    const kat = params.get('kategori');
    if (kat) { const c = $(`input[name="kategori"][value="${kat}"]`, form); if (c) c.checked = true; }
    if (params.get('promo') === '1') $('input[name="promo"]', form).checked = true;
    $$('input[name="q"]').forEach(i => (i.value = q));

    const cocokHarga = (h, p) => h === 'semua' || (h === 'murah' && p < 25000) || (h === 'sedang' && p >= 25000 && p <= 100000) || (h === 'mahal' && p > 100000);

    function chip(teks, hapus) {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'h-9 pl-3 pr-2 inline-flex items-center gap-1.5 rounded-md border border-field text-sm hover:bg-paper active:bg-line';
      b.setAttribute('aria-label', 'Hapus filter ' + teks);
      b.innerHTML = `${teks}<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>`;
      b.addEventListener('click', hapus);
      $('#filter-aktif').appendChild(b);
    }
    function terapkan() {
      const kats = $$('input[name="kategori"]:checked', form).map(i => i.value);
      const harga = $('input[name="harga"]:checked', form).value;
      const promo = $('input[name="promo"]', form).checked;
      const kunci = q.toLowerCase();
      let n = 0;
      kartu.forEach(k => {
        const ok = (!kats.length || kats.includes(k.dataset.kategori)) && cocokHarga(harga, +k.dataset.harga)
          && (!promo || k.dataset.promo === '1') && (!kunci || k.dataset.nama.includes(kunci));
        k.hidden = !ok; if (ok) n++;
      });
      $('#jumlah-hasil').textContent = n;
      $('#hasil-kosong').hidden = n > 0;
      $('#judul-katalog').textContent = q ? `Hasil untuk “${q}”` : kats.length === 1 ? $(`input[value="${kats[0]}"]`, form).dataset.label : 'Semua produk';
      $('#filter-aktif').innerHTML = '';
      if (q) chip(`“${q}”`, () => { q = ''; $$('input[name="q"]').forEach(i => (i.value = '')); history.replaceState(null, '', location.pathname); terapkan(); });
      kats.forEach(v => chip($(`input[value="${v}"]`, form).dataset.label, () => { $(`input[value="${v}"]`, form).checked = false; terapkan(); }));
      if (harga !== 'semua') chip($('input[name="harga"]:checked', form).dataset.label, () => { $('input[name="harga"][value="semua"]', form).checked = true; terapkan(); });
      if (promo) chip('Sedang promo', () => { $('input[name="promo"]', form).checked = false; terapkan(); });
      const aktif = $('#filter-aktif').children.length;
      $('#jumlah-filter').textContent = aktif ? `(${aktif})` : '';
      $('#hapus-semua').hidden = aktif === 0;
    }
    function urutkan() {
      const v = $('#urut').value;
      kartu.slice().sort((a, b) =>
        v === 'murah' ? a.dataset.harga - b.dataset.harga :
        v === 'mahal' ? b.dataset.harga - a.dataset.harga :
        v === 'nama' ? a.dataset.nama.localeCompare(b.dataset.nama) : a.dataset.i - b.dataset.i
      ).forEach(k => grid.appendChild(k));
    }
    function reset() {
      form.reset(); q = ''; $$('input[name="q"]').forEach(i => (i.value = ''));
      history.replaceState(null, '', location.pathname); terapkan();
    }
    form.addEventListener('change', terapkan);
    $('#urut').addEventListener('change', urutkan);
    $('#hapus-semua').addEventListener('click', reset);
    $('#reset-kosong').addEventListener('click', reset);
    $('#reset-filter').addEventListener('click', reset);
    if (!matchMedia('(min-width: 1024px)').matches) $('#panel-filter').open = false;
    terapkan();
  }

  /* ---------- Halaman produk: varian, jumlah, pesan WhatsApp ---------- */
  const pesan = $('#form-pesan');
  if (pesan) {
    const nomorWA = pesan.dataset.wa;
    const jumlah = $('#jumlah');
    const err = $('#err-varian');
    const butuhUkuran = !!$('input[name="ukuran"]', pesan);
    const foto = $('#foto-utama img');

    $$('.thumb').forEach(t => t.addEventListener('click', () => {
      foto.src = t.dataset.src; foto.alt = t.dataset.alt;
      $$('.thumb').forEach(b => b.setAttribute('aria-pressed', String(b === t)));
    }));
    $$('[data-step]').forEach(b => b.addEventListener('click', () => {
      const v = (parseInt(jumlah.value, 10) || 1) + Number(b.dataset.step);
      jumlah.value = Math.min(Math.max(v, +jumlah.min), +jumlah.max); perbarui();
    }));
    function perbarui() {
      const warna = $('input[name="warna"]:checked', pesan).value;
      const ukuran = $('input[name="ukuran"]:checked', pesan);
      $('#warna-terpilih').textContent = warna;
      if ($('#ukuran-terpilih')) $('#ukuran-terpilih').textContent = ukuran ? ukuran.value : 'belum dipilih';
      if (ukuran) err.hidden = true;
      const baris = [`Halo admin Gutama, saya mau pesan:`, `${pesan.dataset.nama} (${pesan.dataset.sku})`, `Warna: ${warna}`];
      if (butuhUkuran) baris.push(`${pesan.dataset.labelUkuran}: ${ukuran ? ukuran.value : '-'}`);
      baris.push(`Jumlah: ${jumlah.value}`);
      const url = `https://wa.me/${nomorWA}?text=${encodeURIComponent(baris.join('\n'))}`;
      $$('.tombol-wa').forEach(a => (a.href = url));
    }
    $$('.tombol-wa').forEach(a => a.addEventListener('click', e => {
      if (butuhUkuran && !$('input[name="ukuran"]:checked', pesan)) {
        e.preventDefault(); err.hidden = false;
        $('#grup-ukuran').scrollIntoView({ behavior: 'smooth', block: 'center' });
        $('input[name="ukuran"]:not(:disabled)', pesan).focus();
      }
    }));
    pesan.addEventListener('change', perbarui);
    jumlah.addEventListener('input', perbarui);
    perbarui();

    const bagikan = $('#tombol-bagikan');
    bagikan.addEventListener('click', async () => {
      const label = $('span', bagikan);
      if (navigator.share) { try { await navigator.share({ title: document.title, url: location.href }); } catch (_) {} return; }
      try { await navigator.clipboard.writeText(location.href); label.textContent = 'Link disalin'; setTimeout(() => (label.textContent = 'Bagikan'), 2000); }
      catch (_) { label.textContent = 'Salin dari kolom alamat'; }
    });
    if (location.hash === '#panduan-ukuran' && $('#panduan-ukuran')) $('#panduan-ukuran').open = true;
  }

  /* ---------- Admin: tabel produk ---------- */
  const tabel = $('#tabel-produk');
  if (tabel) {
    const baris = $$('tbody tr[data-nama]', tabel);
    let status = 'semua';
    function saring() {
      const kunci = $('#cari-produk').value.trim().toLowerCase();
      const kat = $('#saring-kategori').value;
      let n = 0;
      baris.forEach(r => {
        const ok = (!kunci || r.dataset.nama.includes(kunci) || r.dataset.sku.includes(kunci)) && (!kat || r.dataset.kategori === kat)
          && (status === 'semua' || (status === 'tampil' && r.dataset.tampil === '1') || (status === 'sembunyi' && r.dataset.tampil === '0') || (status === 'menipis' && +r.dataset.stok <= 5));
        r.hidden = !ok; if (ok) n++;
      });
      $('#baris-kosong').hidden = n > 0;
      $('#info-jumlah').textContent = `Menampilkan ${n} dari ${baris.length} produk`;
    }
    $$('[data-status]').forEach(b => b.addEventListener('click', () => {
      status = b.dataset.status;
      $$('[data-status]').forEach(x => x.setAttribute('aria-pressed', String(x === b)));
      saring();
    }));
    $('#cari-produk').addEventListener('input', saring);
    $('#saring-kategori').addEventListener('change', saring);
    $('#reset-tabel').addEventListener('click', () => {
      $('#cari-produk').value = ''; $('#saring-kategori').value = ''; $('[data-status="semua"]').click();
    });
    saring();
  }

  /* Dialog hapus: judul ikut nama produk/kategori yang diklik */
  $$('[data-hapus]').forEach(a => a.addEventListener('click', () => {
    const d = $(a.getAttribute('href'));
    $('[data-judul]', d).textContent = a.dataset.hapus;
    const info = $('[data-info]', d);
    if (info && a.dataset.info) info.textContent = a.dataset.info;
  }));

  /* Panel edit kategori: isi form dengan data kartu */
  $$('[data-edit-kategori]').forEach(a => a.addEventListener('click', () => {
    const d = JSON.parse(a.dataset.editKategori);
    $('#edit-judul').textContent = `Edit kategori “${d.nama}”`;
    $('#edit-nama').value = d.nama; $('#edit-slug').value = d.slug; $('#edit-desk').value = d.desk;
  }));

  /* ---------- Admin: form produk ---------- */
  const formProduk = $('#form-produk');
  if (formProduk) {
    const daftarWarna = $('#daftar-warna');
    function pasangHapus(el) { $('[data-hapus-item]', el).addEventListener('click', () => { el.remove(); }); }
    $$('#daftar-warna > li, #daftar-spek > div').forEach(pasangHapus);
    $('#tambah-warna').addEventListener('click', () => {
      const inp = $('#warna-baru');
      const nama = inp.value.trim();
      if (!nama) { inp.focus(); $('#err-warna').hidden = false; return; }
      $('#err-warna').hidden = true;
      const li = $('#tpl-warna').content.firstElementChild.cloneNode(true);
      $('[data-nama-warna]', li).textContent = nama;
      $('input', li).value = nama;
      $('[data-hapus-item]', li).setAttribute('aria-label', 'Hapus warna ' + nama);
      daftarWarna.appendChild(li); pasangHapus(li); inp.value = ''; inp.focus();
    });
    $('#warna-baru').addEventListener('keydown', e => { if (e.key === 'Enter') { e.preventDefault(); $('#tambah-warna').click(); } });
    $('#tambah-spek').addEventListener('click', () => {
      const row = $('#tpl-spek').content.firstElementChild.cloneNode(true);
      $('#daftar-spek').appendChild(row); pasangHapus(row); $('input', row).focus();
    });
    const pv = (id, fn) => $(id).addEventListener('input', fn);
    pv('#nama', e => ($('#pv-nama').textContent = e.target.value || 'Nama produk'));
    pv('#harga', e => { const n = e.target.value.replace(/\D/g, ''); $('#pv-harga').textContent = n ? rupiah(n) : 'Rp0'; });
  }

  /* ---------- Login: tampilkan kata sandi ---------- */
  const lihat = $('#lihat-sandi');
  if (lihat) lihat.addEventListener('click', () => {
    const s = $('#pass'); const tampil = s.type === 'password';
    s.type = tampil ? 'text' : 'password';
    lihat.setAttribute('aria-pressed', String(tampil));
    $('span', lihat).textContent = tampil ? 'Sembunyikan' : 'Tampilkan';
  });
})();
