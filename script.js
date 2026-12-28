// Örnek veri: ilk 4 kayıt müşteri dosyasından, kalanı kodla üretilen hayali kitaplar
const kitaplar = [
  ['Tutunamayanlar', 'Oğuz Atay', 'Roman', 'iyi', 180],
  ['Nutuk', '1960 baskısı', 'Tarih', 'orta', 450],
  ['Küçük Prens', 'Antoine de Saint-Exupéry', 'Çocuk', 'yıpranmış', 40],
  ['Bilgisayar Ağları', 'Ders kitabı', 'Ders kitapları', 'iyi', 120]
];
const sifat = 'Sessiz Kayıp Mavi Eski Uzak Yorgun Gizli Küçük Kırık Sonsuz Yalnız Beyaz Derin Solgun Yeşil Unutulan'.split(' ');
const isim = 'Şehir Bahçe Deniz Mektup Yolculuk Ev Köprü Gölge Sokak Nehir Ada Defter Pencere Orman Liman Saat'.split(' ');
const ek = ['Günlüğü', 'Hikâyesi', 'Masalı', 'Sırrı', 'Şarkısı', 'Notları', 'İzleri', 'Sesi', 'Düşü', 'Haritası', 'Kitabı', 'Anıları', 'Yazı', 'Kışı', 'Baharı', 'Rüyası'];
const ad = 'Ayşe Mehmet Zeynep Ali Elif Can Derya Emre Selin Burak'.split(' ');
const soyad = 'Yılmaz Kaya Demir Çelik Şahin Aydın Arslan Koç Kurt Aslan Polat'.split(' ');
const turler = ['Roman', 'Tarih', 'Şiir', 'Çocuk', 'Ders kitapları', 'Yabancı dil'];
const durumlar = ['iyi', 'orta', 'yıpranmış'];

for (let i = 0; kitaplar.length < 4000; i++) {
  kitaplar.push([
    sifat[i % 16] + ' ' + isim[Math.floor(i / 16) % 16] + ' ' + ek[Math.floor(i / 256) % 16],
    ad[i % 10] + ' ' + soyad[i % 11],
    turler[i % 6],
    durumlar[i % 7 % 3],
    40 + (i * 37 % 45) * 10
  ]);
}

const ara = document.getElementById('ara');
const liste = document.getElementById('kitaplar');
const dugmeler = document.querySelectorAll('.yan-sutun button');
const dahaFazla = document.createElement('button');
dahaFazla.type = 'button';
dahaFazla.textContent = 'Daha fazla kitap göster';
dahaFazla.style.cssText = 'display:block;margin:0 auto;padding:10px 24px;font:inherit;cursor:pointer';
liste.after(dahaFazla);

let kategori = 'Tümü';
let sinir = 24;

function goster() {
  const aranan = ara.value.trim().toLocaleLowerCase('tr');
  const bulunan = kitaplar.filter(([baslik, yazar, tur]) =>
    (kategori === 'Tümü' || tur === kategori) &&
    (baslik + ' ' + yazar).toLocaleLowerCase('tr').includes(aranan));
  liste.innerHTML = bulunan.slice(0, sinir).map(([baslik, yazar, tur, durum, fiyat]) =>
    `<article class="kart"><h2>${baslik}</h2><p>${yazar}</p><p>Durumu: ${durum}</p><p class="fiyat">${fiyat} TL</p></article>`).join('');
  document.getElementById('sonuc').textContent =
    bulunan.length ? bulunan.length + ' kitap bulundu' : 'Bu aramada kitap bulunamadı.';
  dahaFazla.hidden = bulunan.length <= sinir;
  dahaFazla.style.display = dahaFazla.hidden ? 'none' : 'block';
}

ara.addEventListener('input', () => { sinir = 24; goster(); });
dahaFazla.addEventListener('click', () => { sinir += 24; goster(); });
dugmeler.forEach(d => d.addEventListener('click', () => {
  kategori = d.textContent;
  sinir = 24;
  dugmeler.forEach(x => x.setAttribute('aria-pressed', x === d));
  goster();
}));
goster();
