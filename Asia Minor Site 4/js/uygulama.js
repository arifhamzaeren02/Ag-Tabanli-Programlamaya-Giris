const grupAdi="Asia Minor";
const ilkAlbumYili=1979;
const ikinciAlbumYili=1980;
const ucuncuAlbumYili=2021;
const mevcutYil=2026;

console.log(grupAdi+"web sitesi yüklendi.");

const ilkAlbumdenBeri=mevcutYil-ilkAlbumYili;
const araVerilenSure=ucuncuAlbumYili-ikinciAlbumYili;

console.log("İlk albümden bu yana geçen yıl:", ilkAlbumdenBeri);
console.log("İkinci ve üçüncü albüm arasındaki süre:", araVerilenSure, "yıl");

const album1Sarki=9;
const album2Sarki=6;
const album3Sarki=8;
const albumSayisi=3;

const toplamSarki=album1Sarki+album2Sarki+album3Sarki;
const ortalamaSarki=toplamSarki/albumSayisi;

console.log("Toplam albüm sayısı:", albumSayisi);
console.log("Toplam şarkı sayısı:", toplamSarki);
console.log("Albüm başına ortalama şarkı:", ortalamaSarki);

let aktifUyeSayisi=5;
console.log("Güncel sahne kadrosu üye sayısı:", aktifUyeSayisi);

let ziyaretSayaci=1;
ziyaretSayaci=ziyaretSayaci+1;
console.log("Örnek sayaç artışı:", ziyaretSayaci);