//GALERIA ZDJĘĆ
//tablica ze slajdami
const slajdy = [
    {
        zdjecia: ["img/sidi_bou_said_1.jpg", "img/sidi_bou_said_2.jpg", "img/sidi_bou_said_3.jpg"],
        opis: "Sidi Bou Said – malownicze miasteczko na północnym wybrzeżu Tunezji, słynące z białych domów z niebieskimi drzwiami i okiennicami, które tworzą niezapomniany obraz. Urokliwe uliczki wiją się wśród kwiatów i palm, a z punktów widokowych roztacza się zapierający dech w piersiach widok na błękitne wody Morza Śródziemnego. To miejsce, gdzie tradycja spotyka się z artystycznym duchem, przyciągając miłośników fotografii i piękna."
    },
    {
        zdjecia: ["img/kartagina_1.jpg", "img/kartagina_2.jpg", "img/kartagina_3.jpg"],
        opis: "Ruiny starożytnej Kartaginy – dawnej potęgi fenickiej cywilizacji, będące jednym z najważniejszych stanowisk archeologicznych w Tunezji. Miejsce pełne monumentalnych kolumn, starożytnych świątyń, amfiteatru i mozaik, które przypominają o wielkości i rozwoju tej starożytnej metropolii. Spacerując po tym miejscu, można poczuć ducha dawnych czasów i odkrywać tajemnice historii."
    },
    {
        zdjecia: ["img/medyna_tunis_1.jpg", "img/medyna_tunis_2.jpg", "img/medyna_tunis_3.jpg"],
        opis: "Wąskie, kręte uliczki Medyny w Tunisie tętnią życiem i kolorem. Stragany z przyprawami, tkaninami i rękodziełem tworzą niepowtarzalną atmosferę orientalnego bazaru. Tu można poczuć aromaty przypraw, usłyszeć gwar sprzedawców i podziwiać tradycyjną architekturę z wysokimi, zdobionymi bramami i cienistymi dziedzińcami. Idealne miejsce na zanurzenie się w kulturze i codziennym życiu Tunezji."
    },
    {
        zdjecia: ["img/el_djem_1.jpg", "img/el_djem_2.jpg", "img/el_djem_3.jpg"],
        opis: "Imponujący amfiteatr w El Djem to jedna z największych i najlepiej zachowanych starożytnych ruin rzymskich na świecie. Wzniesiony w II wieku naszej ery, mógł pomieścić nawet 35 tysięcy widzów, którzy zasiadali na kamiennych trybunach, podziwiając walki gladiatorów i widowiska teatralne. Jego monumentalna architektura i ogromne mury świadczą o potędze imperium rzymskiego w Afryce Północnej. Spacerując po tym miejscu, można poczuć ducha starożytności i wyobrazić sobie sceny z czasów wielkich widowisk."
    },
    {
        zdjecia: ["img/djerba_1.jpg", "img/djerba_2.jpg", "img/djerba_3.jpg"],
        opis: "Wyspa Djerba to oaza spokoju i piękna, słynąca z piaszczystych plaż, błękitnych wód i tradycyjnych wiosek. Tutejsza kultura berberyjska i arabska odzwierciedla się w architekturze, targach i rękodziele. To idealne miejsce na relaks, plażowanie i poznanie lokalnej kuchni, pełnej świeżych ryb i przypraw."
    },
    {
        zdjecia: ["img/matmata_1.jpg", "img/matmata_2.jpg", "img/matmata_3.jpg"],
        opis: "Unikalna wioska Matmata zachwyca nietuzinkową architekturą – domami wykutymi w skałach, które wtopione są w pustynny pejzaż. Te podziemne osiedla, znane z filmów, takich jak „Gwiezdne wojny”, służyły mieszkańcom jako naturalna ochrona przed upałem i ekstremalnymi warunkami klimatycznymi. Wąskie korytarze, kamienne sypialnie i dziedzińce tworzą niezwykłe, odosobnione miejsce, gdzie historia i tradycja przenikają się z codziennym życiem. To fascynujące połączenie funkcjonalności i kultury, które odzwierciedla głęboki związek mieszkańców z naturą."
    },
    {
        zdjecia: ["img/sahara_1.jpg", "img/sahara_2.jpg", "img/sahara_3.jpg"],
        opis: "Rozległa i majestatyczna Sahara – największa gorąca pustynia na świecie, rozciągająca się na setki kilometrów. Biały piasek, imponujące wydmy o złocistym kolorze i nieskończona przestrzeń tworzą wyjątkowy pejzaż. To miejsce, które inspiruje do odkrywania tajemnic natury, a przejażdżka na wielbłądach i noc pod gwiazdami zostają w pamięci na zawsze."
    },
    {
        zdjecia: ["img/chott_el_jerid_1.jpg", "img/chott_el_jerid_2.jpg", "img/chott_el_jerid_3.jpg"],
        opis: "Słone jezioro Chott El Jerid, największe słone rozlewisko w Tunezji, które w czasie deszczów zamienia się w powierzchnię pełną błyszczącej soli i błękitnych lagun. To miejsce słynące z niezwykłych zjawisk optycznych, mirażu i surrealistycznej scenerii, przypominającej krajobraz innej planety. Idealne do fotografowania i zanurzenia się w pustynnej magii."
    },
    {
        zdjecia: ["img/oaza_chebika_1.jpg", "img/oaza_chebika_2.jpg", "img/oaza_chebika_3.jpg"],
        opis: "Oaza Chebika, ukryta wysoko w górach Atlasu, to oaza spokoju i oddechu od pustynnych krajobrazów. Z palmami, wodospadami i tradycyjnymi domami, stanowi idealne miejsce na relaks i kontemplację natury. Woda, roślinność i górski klimat tworzą unikalną atmosferę, będącą odskocznią od upałów pustyni."
    },
    {
        zdjecia: ["img/fenek_pustynny_1.jpg", "img/fenek_pustynny_2.jpg", "img/fenek_pustynny_3.jpg"],
        opis: "Fenek pustynny, znany również jako „lis fenek”, to uroczy i sprytny ssak zamieszkujący pustynne tereny Tunezji. Jego duże, czarne uszy pełnią funkcję termoregulacyjną, pomagając w chłodzeniu ciała podczas gorącego dnia. Charakterystyczne, spłaszczone ciało, miękkie futro i ciekawy wygląd sprawiają, że fenek jest jednym z najbardziej rozpoznawalnych symboli pustyni. To zwierzę, które świetnie przystosowało się do życia w ekstremalnych warunkach, polując na owady i roznosząc swoje „domki” pod piaskiem. Spotkanie fenka podczas safari na pustyni to niezapomniane przeżycie, a jego uroczy wygląd podbija serca miłośników przyrody z całego świata."
    }
];

//numer aktualnego slajdu
let numerSlajdu = 0;

//pobranie elementów z HTML
const wszystkieZdjecia = document.querySelectorAll(".slide-img");
const opisMiejsca = document.getElementById("slide-opis");
const przyciskPoprzedni = document.getElementById("poprzednie-przycisk");
const przyciskNastepny = document.getElementById("nastepne-przycisk");

//funkcja pokazująca slajd (z efektem zanikania)
function pokazSlajd(numerSlajdu) {
    const slajd = slajdy[numerSlajdu]
    //ukrycie zdjęć i opisu
    wszystkieZdjecia.forEach(img => img.style.opacity = 0)

    //zmiana zdjęć i opisu po 300ms
    setTimeout(function () {
        for (let i = 0; i < 3; i ++) {
            wszystkieZdjecia[i].src = slajd.zdjecia[i]
        }
        opisMiejsca.textContent = slajd.opis

        //ponowne pokazanie zdjęcia i opisu
        wszystkieZdjecia.forEach(img => img.style.opacity = 1);
    }, 300);
}

// pokazanie pierwszego slajdu
pokazSlajd(numerSlajdu);

//kliknięcie przycisku poprzedniego zdjęcia
przyciskPoprzedni.addEventListener("click", function () {
    numerSlajdu--;
    if (numerSlajdu < 0) {
        numerSlajdu = slajdy.length - 1;
    }
    pokazSlajd(numerSlajdu);
});

//kliknięcie przycisku następnego zdjęcia
przyciskNastepny.addEventListener("click", function () {
    numerSlajdu++;
    if (numerSlajdu >= slajdy.length) {
        numerSlajdu = 0;
    }
    pokazSlajd(numerSlajdu);
});

//PODSTRONA Z QUIZEM
function sprawdzOdpowiedz(przycisk, czyPoprawna) {
    //przypisanie kontenera tego konkretnego pytania do zmiennej
    let rodzic = przycisk.parentElement;
    let wszystkiePrzyciski = rodzic.querySelectorAll('button');
    //zablokowanie wszystkich przycisków w tym pytaniu
    wszystkiePrzyciski.forEach(przycisk => {
        przycisk.disabled = true;
        //dodanie do przycisku, który ma przypisaną wartość true (przy wywoływaniu funkcji w quiz.html), klasy zmieniającej jego kolor na zielony
        if (przycisk.getAttribute('onclick').includes('true')) {
        przycisk.classList.add('poprawna');
        }
    });
        //dodanie do przycisku, który ma przypisaną wartość false (przy wywoływaniu funkcji w quiz.html), klasy zmieniającej jego kolor na czerwony
    if (!czyPoprawna) {
        przycisk.classList.add('bledna');
    }
}