const ara = document.getElementById('ara');
const kartlar = document.querySelectorAll('.kart');
const dugmeler = document.querySelectorAll('.yan-sutun button');
let kategori = 'Tümü';

function filtrele() {
  const aranan = ara.value.trim().toLocaleLowerCase('tr');
  let sayi = 0;
  kartlar.forEach(kart => {
    const uyuyor = kart.textContent.toLocaleLowerCase('tr').includes(aranan) &&
      (kategori === 'Tümü' || kart.dataset.kategori === kategori);
    kart.hidden = !uyuyor;
    if (uyuyor) sayi++;
  });
  document.getElementById('sonuc').textContent =
    sayi ? sayi + ' kitap bulundu' : 'Bu aramada kitap bulunamadı.';
}

ara.addEventListener('input', filtrele);
dugmeler.forEach(d => d.addEventListener('click', () => {
  kategori = d.textContent;
  dugmeler.forEach(x => x.setAttribute('aria-pressed', x === d));
  filtrele();
}));
