// ! DOM ELEMANLARINI SEÇELİM
const planetForm = document.querySelector("#planetForm");
const kiloInput = document.querySelector("#kiloInput");
const gezegenSelect = document.querySelector("#gezegenSelect");
const btnHesapla = document.querySelector("#btnHesapla");

const errorMessage = document.querySelector("#errorMessage");
const btnText = document.querySelector("#btnText");
const btnLoader = document.querySelector("#btnLoader");

const planetImage = document.querySelector("#planetImage");
const sonuc = document.querySelector("#sonuc");

// ! GEZEGEN VERİLERİ
const gezegenVerileri = [
    {name : "Dünya", gravity : 9.81},
    {name : "Jüpiter", gravity : 24.79},
    {name : "Merkür", gravity : 3.70},
    {name : "Venüs", gravity : 8.90},
    {name : "Mars", gravity : 3.71},
    {name : "Satürn", gravity : 10.44},
    {name : "Uranüs", gravity : 8.87},
    {name : "Neptün", gravity : 11.15},
    {name : "Ay", gravity : 1.62},
    {name : "Plüton", gravity : 0.62},
]

// ! YARDIMCI FONKSİYONLAR
// Ağırlık hesaplama fonksiyonu
// kütle = ağırlık / yerçekimi ivmesi;
const agirlikHesapla = (kilo, gezegenYerCekimi) => {
    const kütle = kilo / 9.81;
    const yeniAgirlik = kütle * gezegenYerCekimi;
    return yeniAgirlik.toFixed(2);
}

// Input validasyon fonksiyonu
const inputValidasyonu = (kilo) => {
    const kiloString = String(kilo).trim();
    if(!kilo || kiloString === ""){
        return {
            isValid : false,
            message : "Lütfen kilogram değeri giriniz."
        }
    }

    const kiloNumara = Number(kilo);
    if(isNaN(kiloNumara)){
        return {
            isValid : false,
            message : "Geçerli bir sayı giriniz."
        }
    }

    if(kiloNumara <= 0){
        return {
            isValid : false,
            message : "Kilogram değeri 0'dan büyük olmalıdır."
        }
    }

    if(kiloNumara >= 1000){
        return {
            isValid : false,
            message : "Lütfen 1000kg altında bir değer giriniz."
        }
    }

    return{
        isValid : true,
        message : "",
    };
}

// Hata mesajı gösteren fonksiyon
const hataGoster = (mesaj) => {
    errorMessage.textContent = mesaj;
    errorMessage.classList.remove("d-none");

    setTimeout(()=>{
        errorMessage.classList.add("d-none");
    },3000)
};

// Sonuçları gösteren fonksiyon
const sonucGöster = (gezegenAdi, hesaplananAgirlik) => {
    const imagePath = `img/${gezegenAdi.toLowerCase()}.png`;
    planetImage.setAttribute("src", imagePath);
    planetImage.setAttribute("alt", `${gezegenAdi} gezegeni`);

    // Sonuç metnini güncelle
    sonuc.classList.add("text-danger");
    sonuc.classList.remove("text-white");
    sonuc.innerHTML = `
        <strong>Seçtiğiniz gezegen :</strong> ${gezegenAdi} <br>
        <strong>Bu gezegendeki ağırlığınız : </strong> ${hesaplananAgirlik}kg
    `;
}

// Formu Sıfırla
const formuSifirla = () => {
    kiloInput.value = "";
    gezegenSelect.value = "";
    // errorMessage.classList.add("d-none");
};

// Loading durumunu kontrol eden fonksiyon
const loadingDurumu = (goster) => {
    if(goster){
        btnText.classList.add("d-none");
        btnLoader.classList.remove("d-none");
        btnHesapla.disabled = true;
    }else{
        btnText.classList.remove("d-none");
        btnLoader.classList.add("d-none");
        btnHesapla.disabled = false;
    }
}

// ! Programı Çalıştırma Zamanı!!!!
planetForm.addEventListener("submit", function(e){
    e.preventDefault();

    // İlk olarak loading çalışsın.
    loadingDurumu(true);

    setTimeout(()=>{
        const girilenKilo = kiloInput.value;
        const secilenGezilen = gezegenSelect.value;

        // Validasyon kontrolü
        const validasyonSonucu = inputValidasyonu(girilenKilo);

        if(!validasyonSonucu.isValid){
            hataGoster(validasyonSonucu.message);
            loadingDurumu(false);
            return; // hata var demektir. Aşağıdaki kodların çalışmasına izin vermez.
        };

        if(!secilenGezilen || secilenGezilen === ""){
            hataGoster("Gezegen seçimi yapınız.");
            loadingDurumu(false);
            return;
        };

        const secilenGezegenVerisi = gezegenVerileri.find((gezegen)=>{
            return gezegen.name == secilenGezilen
        });

        if(secilenGezegenVerisi){
            const kiloNumara = Number(girilenKilo);
            const hesaplananAgirlik = agirlikHesapla(kiloNumara,secilenGezegenVerisi.gravity);

            sonucGöster(secilenGezilen,hesaplananAgirlik);
            formuSifirla();
        }else{
            hataGoster("Gezegen Bulunamadı!");
        }

        loadingDurumu(false);
    },1500)
});
