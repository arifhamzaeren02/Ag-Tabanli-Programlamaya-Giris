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


const tanitimYazisi=document.querySelector("#tanitimYazisi");
const yaziDegistir=document.querySelector("#yaziDegistir");

if(yaziDegistir!==null){
    yaziDegistir.addEventListener("click",function(){
        if(tanitimYazisi.textContent==="Asia Minor resmi web sitesine hoş geldiniz."){
            tanitimYazisi.textContent="Asia Minor, 1970'lerde kurulan bir progresif rock grubudur.";
            yaziDegistir.textContent="Karşılamaya Dön";
        }
        else{
            tanitimYazisi.textContent="Asia Minor resmi web sitesine hoş geldiniz.";
            yaziDegistir.textContent="Kısa Bilgiyi Göster";
        }

    });
}

let sayi=0;
const ekran=document.querySelector("#sayi");
const artir=document.querySelector("#artir");
const azalt=document.querySelector("#azalt");
const sifirla=document.querySelector("#sifirla");
const sayacUyari=document.querySelector("#sayacUyari");

if(artir!==null){
    artir.addEventListener("click",function(){
        sayi=sayi+1;
        ekran.textContent=sayi;
        sayacUyari.textContent="";
    });

    azalt.addEventListener("click",function(){
        if(sayi>0){
            sayi=sayi-1;
            ekran.textContent=sayi;
            sayacUyari.textContent="";
        }
        else{
            sayacUyari.textContent="Sayı 0'dan küçük olamaz!";
        }
    });

    sifirla.addEventListener("click",function(){
        sayi=0;
        ekran.textContent=sayi;
        sayacUyari.textContent="";
    });
}



const parca1=document.querySelector("#parca1");
const parca2=document.querySelector("#parca2");
const parcaAktar=document.querySelector("#parcaAktar");
const parcaUyari=document.querySelector("#parcaUyari");

if(parcaAktar!==null){
    parcaAktar.addEventListener("click",function(){
        if(parca1.value!=="" && parca2.value!==""){
            let gecici=parca1.value;
            parca1.value=parca2.value;
            parca2.value=gecici;
            parcaUyari.textContent="İki Parçanın Yeri Değiştirildi.";
        }
        else if(parca1.value!=="" && parca2.value===""){
            parca2.value=parca1.value;
            parca1.value="";
            parcaUyari.textContent="Parça 2. Sıraya Alındı.";
        }
        else if(parca1.value==="" && parca2.value!==""){
            parca1.value=parca2.value;
            parca2.value="";
            parcaUyari.textContent="Parça 1. Sıraya Alındı.";
        }
        else{
            parcaUyari.textContent="Değiştirilecek Parça Yok.";
        }
    });
}

const iletisimFormu= document.querySelector("#iletisimFormu");
const adSoyad = document.querySelector("#adSoyad");
const eposta = document.querySelector("#eposta");
const telefon = document.querySelector("#telefon");
const mesaj = document.querySelector("#mesaj");
const formMesaj= document.querySelector("#formMesaj");

if(iletisimFormu !== null){
    iletisimFormu.addEventListener("submit", function(event){
        event.preventDefault();

        adSoyad.classList.remove("hata");
        eposta.classList.remove("hata");
        telefon.classList.remove("hata");
        mesaj.classList.remove("hata");

        if(adSoyad.value === ""){
            adSoyad.classList.add("hata");
            formMesaj.textContent="Lütfen adınızı ve soyadınızı girin.";
        } else if(eposta.value === ""){
            eposta.classList.add("hata");
            formMesaj.textContent="Lütfen e-posta adresinizi girin.";
        } else if (eposta.value.includes("@") === false || eposta.value.includes(".") === false){
            eposta.classList.add("hata");
            formMesaj.textContent="Lütfen geçerli bir e-posta adresi girin.";
        } else if(telefon.value === ""){
            telefon.classList.add("hata");
            formMesaj.textContent="Lütfen telefon numaranızı girin.";
        } else if(mesaj.value === ""){
            mesaj.classList.add("hata");
            formMesaj.textContent="Lütfen mesajınızı yazın.";
        } else{
            formMesaj.textContent="Teşekkürler " + adSoyad.value + ", mesajınız başarıyla alındı.";
            adSoyad.value="";
            eposta.value="";
            telefon.value="";
            mesaj.value="";
        }
    });
}