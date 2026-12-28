// Örnek veri: ilk 4 kayıt müşteri dosyasından, sonra bilinen kitaplar, kalanı kodla üretilen hayali kitaplar
const kitaplar = [
  ['Tutunamayanlar', 'Oğuz Atay', 'Roman', 'iyi', 180],
  ['Nutuk', '1960 baskısı', 'Tarih', 'orta', 450],
  ['Küçük Prens', 'Antoine de Saint-Exupéry', 'Çocuk', 'yıpranmış', 40],
  ['Bilgisayar Ağları', 'Ders kitabı', 'Ders kitapları', 'iyi', 120]
];
// Çok bilinen kitaplar
[
  ['Suç ve Ceza', 'Dostoyevski', 'Roman'],
  ['Karamazov Kardeşler', 'Dostoyevski', 'Roman'],
  ['Sefiller', 'Victor Hugo', 'Roman'],
  ['Anna Karenina', 'Tolstoy', 'Roman'],
  ['Savaş ve Barış', 'Tolstoy', 'Roman'],
  ['Kürk Mantolu Madonna', 'Sabahattin Ali', 'Roman'],
  ['İçimizdeki Şeytan', 'Sabahattin Ali', 'Roman'],
  ['Kuyucaklı Yusuf', 'Sabahattin Ali', 'Roman'],
  ['İnce Memed', 'Yaşar Kemal', 'Roman'],
  ['Saatleri Ayarlama Enstitüsü', 'Ahmet Hamdi Tanpınar', 'Roman'],
  ['Huzur', 'Ahmet Hamdi Tanpınar', 'Roman'],
  ['Çalıkuşu', 'Reşat Nuri Güntekin', 'Roman'],
  ['Masumiyet Müzesi', 'Orhan Pamuk', 'Roman'],
  ['Benim Adım Kırmızı', 'Orhan Pamuk', 'Roman'],
  ['1984', 'George Orwell', 'Roman'],
  ['Hayvan Çiftliği', 'George Orwell', 'Roman'],
  ['Simyacı', 'Paulo Coelho', 'Roman'],
  ['Dönüşüm', 'Franz Kafka', 'Roman'],
  ['Yabancı', 'Albert Camus', 'Roman'],
  ['Fareler ve İnsanlar', 'John Steinbeck', 'Roman'],
  ['Şu Çılgın Türkler', 'Turgut Özakman', 'Tarih'],
  ['İmparatorluğun En Uzun Yüzyılı', 'İlber Ortaylı', 'Tarih'],
  ['Sapiens', 'Yuval Noah Harari', 'Tarih'],
  ['Devlet Ana', 'Kemal Tahir', 'Tarih'],
  ['Osmancık', 'Tarık Buğra', 'Tarih'],
  ['Safahat', 'Mehmet Akif Ersoy', 'Şiir'],
  ['Memleketimden İnsan Manzaraları', 'Nâzım Hikmet', 'Şiir'],
  ['Ben Sana Mecburum', 'Attilâ İlhan', 'Şiir'],
  ['Sevda Sözleri', 'Cemal Süreya', 'Şiir'],
  ['Çile', 'Necip Fazıl Kısakürek', 'Şiir'],
  ['Garip', 'Orhan Veli Kanık', 'Şiir'],
  ['Şeker Portakalı', 'José Mauro de Vasconcelos', 'Çocuk'],
  ['Pinokyo', 'Carlo Collodi', 'Çocuk'],
  ['Heidi', 'Johanna Spyri', 'Çocuk'],
  ['Pollyanna', 'Eleanor H. Porter', 'Çocuk'],
  ['Charlie\'nin Çikolata Fabrikası', 'Roald Dahl', 'Çocuk'],
  ['Define Adası', 'Robert Louis Stevenson', 'Çocuk'],
  ['Pride and Prejudice', 'Jane Austen', 'Yabancı dil'],
  ['Animal Farm', 'George Orwell', 'Yabancı dil'],
  ['The Great Gatsby', 'F. Scott Fitzgerald', 'Yabancı dil'],
  ['Oliver Twist', 'Charles Dickens', 'Yabancı dil'],
  ['Jane Eyre', 'Charlotte Brontë', 'Yabancı dil'],
].forEach(([baslik, yazar, tur], i) => {
  const durum = ['iyi', 'orta', 'yıpranmış'][i % 3];
  kitaplar.push([baslik, yazar, tur, durum, fiyatVer(durum, i)]);
});

// Fiyat duruma göre: iyi 160-250, orta 90-150, yıpranmış 40-80 TL
function fiyatVer(durum, i) {
  if (durum === 'iyi') return 160 + (i * 7 % 10) * 10;
  if (durum === 'orta') return 90 + (i * 3 % 7) * 10;
  return 40 + (i % 5) * 10;
}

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
    fiyatVer(durumlar[i % 7 % 3], i)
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
