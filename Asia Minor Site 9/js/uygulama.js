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


let albumBegeni=12;
let albumBegenildi=false;

const albumBegenDugme=document.querySelector("#albumBegen");
const albumBegeniYazi=document.querySelector("#albumBegeniSayisi");

if(albumBegenDugme !== null){
    albumBegenDugme.addEventListener("click", function(){
        if(albumBegenildi === false){
            albumBegeni=albumBegeni+1;
            albumBegenildi=true;
            albumBegenDugme.textContent="Beğendin";
        }
        else{
            albumBegeni=albumBegeni-1;
            albumBegenildi=false;
            albumBegenDugme.textContent="Beğen";
        }
        albumBegeniYazi.textContent=albumBegeni + " beğeni";
    });
}

const albumler=[
    {
        ad:"Crossing the Line (1979)",
        kapak:"ctl.jpg",
        aciklama:"Grubun doğu ezgilerini progresif rock ile buluşturduğu ilk stüdyo albümü.",
        parcalar: [
            "Preface",
            "Mahzun Gözler",
            "Mystic Dance",
            "Misfortune",
            "Landscape",
            "Visions",
            "Without Stir",
            "Hayal Dolu Günler İçin",
            "Postface"
        ]
    },
    {
        ad:"Between Flesh and Divine (1980)",
        kapak:"bfad.jpg",
        aciklama:"Flüt ve gitar geçişleriyle türün klasikleri arasında sayılan ikinci albüm.",
        parcalar: [
            "Nightwind",
            "Northern Lights",
            "Boundless",
            "Dedicace",
            "Lost in a Dream Yell",
            "Dreadful Memories"
        ]
    },
    {
        ad:"Points of Libration (2021)",
        kapak:"pol.png",
        aciklama:"Uzun aradan sonra grubun modern düzenlemelerle döndüğü üçüncü albüm.",
        parcalar: [
            "Deadline of a Lifetime",
            "In the Mist",
            "Crossing in Between",
            "Oriental Game",
            "The Twister",
            "Melancholia's Kingdom",
            "Urban Silk",
            "Radyo Hatırası"
        ]
    },
    {
        ad:"Stamina (2026)",
        kapak:"stamina.jpeg",
        aciklama:"Asia Minor'un en yeni stüdyo albümü.",
        parcalar: [
            "Sand Girl",
            "Blind Dervish",
            "Blinking Greenlight",
            "Hayalet",
            "Sayfalarca Bugün",
            "Wedding Gown",
            "Eye-Lands",
            "Winding Sparks",
            "Silent Feelings"
        ]
    }
];

const albumListesi=document.querySelector("#albumListesi");

if(albumListesi !== null){
    let albumHtml="";

    for(let i=0; i<albumler.length; i++){
        let parcaHtml="";
        for(let j=0; j<albumler[i].parcalar.length; j++){
            parcaHtml=parcaHtml + "<li>" + albumler[i].parcalar[j] + "</li>";
        }

        albumHtml=
            albumHtml+
            '<section class="album-kart">'+
                '<div class="album-kapak-kutu">'+
                    "<h2>" + albumler[i].ad + "</h2>"+
                    '<img src="' + albumler[i].kapak + '" alt="' + albumler[i].ad + '">' +
                "</div>" +
                '<div class="album-parcalar">' +
                    "<p>" + albumler[i].aciklama + "</p>" +
                    "<ol>" +parcaHtml + "</ol>" +
                "</div>" +
                '<button class="favori-ekle">Favorilere Ekle</button>' +
            "</section>";
    }

    albumListesi.innerHTML = albumHtml;

    const favoriListe=document.querySelector("#favoriListe");
    const favoriMesaj=document.querySelector("#favoriMesaj");
    const favoriButonlari=document.querySelectorAll(".favori-ekle");

    let favoriler=[];
    const kayitliFavoriler=localStorage.getItem("favoriAlbumler");

    if(kayitliFavoriler !== null){
        favoriler=JSON.parse(kayitliFavoriler);
    }

    function favorileriGoster(){
        if(favoriler.length === 0){
            favoriListe.innerHTML="<li>Henüz favori albüm eklenmedi.</li>";
        }else{
            let favoriHtml="";
            for(let i=0; i<favoriler.length; i++){
                favoriHtml=
                    favoriHtml +
                    '<li class="favori-satir">' +
                        "<span>" + (i+1) + ". " + favoriler[i]+ "</span>" +
                        '<div class="favori-butonlar">' +
                            '<button class="favori-yukari">Yukarı Taşı</button>' +
                            '<button class="favori-sil">Sil</button>' +
                        "</div>" +
                    "</li>";
            }
            favoriListe.innerHTML=favoriHtml;

            const yukariButonlari=document.querySelectorAll(".favori-yukari");
            const silButonlari=document.querySelectorAll(".favori-sil");

            for(let i=0; i<yukariButonlari.length; i++){
                yukariButonlari[i].addEventListener("click",function(){
                    if(i>0){
                        let gecici=favoriler[i-1];
                        favoriler[i-1]=favoriler[i];
                        favoriler[i]=gecici;
                        localStorage.setItem("favoriAlbumler", JSON.stringify(favoriler));
                        favoriMesaj.textContent="Favori sırası güncellendi.";
                        favorileriGoster();
                    } else{
                        favoriMesaj.textContent="Bu albüm zaten ilk sırada.";
                    }
                });
            }

            for(let i=0; i<silButonlari.length; i++){
                silButonlari[i].addEventListener("click", function(){
                    const silinenAlbum=favoriler[i];
                    favoriler.splice(i, 1);
                    localStorage.setItem("favoriAlbumler", JSON.stringify(favoriler));
                    favoriMesaj.textContent=silinenAlbum+" favorilerden silindi.";
                    favorileriGoster();
                });
            }
        }
    }


    favorileriGoster();

    for(let i=0; i<favoriButonlari.length; i++){
        favoriButonlari[i].addEventListener("click", function(){
            const secilenAlbum=albumler[i].ad;

            if(favoriler.includes(secilenAlbum) === true){
                favoriMesaj.textContent=secilenAlbum + " zaten favorilerinizde.";
            }
            else{
                favoriler.push(secilenAlbum);
                localStorage.setItem("favoriAlbumler", JSON.stringify(favoriler));
                favoriMesaj.textContent=secilenAlbum + " favorilere eklendi.";
                favorileriGoster();
            }
        });
    }
}

const konserler=[
    {tarih:"2013", sehir:"Paris", etkinlik:"Yeniden Birleşme Konseri", durum:"Tamamlandı"},
    {tarih:"2021", sehir:"Paris", etkinlik:"Points of Libration Lansmanı", durum:"Tamamlandı"}
];

const konserTablosu=document.querySelector("#konserTablosu");

if(konserTablosu !== null){
    let konserHtml="";

    for(let i=0; i<konserler.length; i++){
        konserHtml=
            konserHtml+
            "<tr>"+
                "<td>" + konserler[i].tarih + "</td>" +
                "<td>" + konserler[i].sehir + "</td>" +
                "<td>" + konserler[i].etkinlik + "</td>" +
                "<td>" + konserler[i].durum + "</td>" +
            "</tr>";
    }

    konserHtml=
        konserHtml +
        "<tr>" +
            "<td>2026</td>" +
            '<td colspan="3">Yeni konser tarihleri henüz duyurulmadı</td>' +
        "</tr>";
    
    konserTablosu.innerHTML=konserHtml;
}