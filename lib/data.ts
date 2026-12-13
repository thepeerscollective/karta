/** Films on the lightbox: photo + x-ray of the same patient, aligned. */
export const FILMS = [
  { id: 'pies', name: 'Fasola', who: 'pies, 6 lat', note: 'Biodra w porządku. Serce dobrej wielkości.', alt: 'Pies siedzi na kocyku na stole w gabinecie' },
  { id: 'kot', name: 'Mruk', who: 'kot, 9 lat', note: 'Kręgosłup bez zmian. Lekka nadwaga.', alt: 'Pręgowany kot siedzi na kocu w kratę i patrzy w obiektyw' },
  { id: 'krolik', name: 'Kluska', who: 'królik, 3 lata', note: 'Zęby trzonowe do kontroli za pół roku.', alt: 'Królik baran siedzi bokiem na ręczniku' },
  { id: 'zolw', name: 'Profesor', who: 'żółw, 41 lat', note: 'Płuca czyste. Pancerz bez pęknięć.', alt: 'Żółw stepowy widziany z góry na stalowym stole' },
] as const;

export type Step = { t: string; what: string; you: string };
export type Proc = { slug: string; name: string; img: string; alt: string; time: string; price: string; lead: string; steps: Step[]; after: string };

/** Real procedures, step by step. "you" = where the owner is at that moment. */
export const PROCS: Proc[] = [
  {
    slug: 'badanie', name: 'Badanie ogólne', img: 'serce', alt: 'Lekarka osłuchuje kota, którego opiekunka trzyma na rękach', time: '30 min', price: '150 zł', lead: 'Pierwsza wizyta albo coś Cię niepokoi.',
    steps: [
      { t: '0 min', what: 'Ważenie. Waga stoi na podłodze, kładziemy na niej kocyk. Jeśli przyniesiesz swój, będzie pachniał domem.', you: 'obok wagi' },
      { t: '5 min', what: 'Rozmowa. Pytamy, co je, jak śpi, co się zmieniło i od kiedy. Notujemy przy Tobie.', you: 'przy stole' },
      { t: '10 min', what: 'Badanie od nosa do ogona: oczy, uszy, zęby, węzły chłonne, brzuch, skóra, serce i płuca.', you: 'przy stole, możesz trzymać' },
      { t: '25 min', what: 'Omówienie. Mówimy, co znaleźliśmy, i od razu podajemy cenę, jeśli trzeba coś zrobić dalej.', you: 'przy stole' },
      { t: '30 min', what: 'Dostajesz kartkę z wynikiem badania i planem. Tę samą wysyłamy mailem.', you: 'w drodze do domu' },
    ],
    after: 'Jeśli coś wyjdzie w domu, dzwonisz pod ten sam numer. Pytania po wizycie są bez opłaty.',
  },
  {
    slug: 'szczepienie', name: 'Szczepienie', img: 'szczepienie', alt: 'Lekarka szczepi szczeniaka, opiekunka głaszcze go po głowie', time: '20 min', price: '120–160 zł', lead: 'Szczenięta, kocięta i przypominające raz w roku.',
    steps: [
      { t: '0 min', what: 'Ważenie i krótkie badanie. Szczepimy tylko zdrowe zwierzę, więc najpierw sprawdzamy temperaturę i osłuchujemy.', you: 'przy stole' },
      { t: '8 min', what: 'Zastrzyk pod skórę na karku. Trwa dwie sekundy. Smaczek dostaje przed i po.', you: 'przy stole, możesz trzymać' },
      { t: '10 min', what: 'Wpis do książeczki zdrowia albo paszportu, z naklejką szczepionki i datą następnej dawki.', you: 'przy stole' },
      { t: '10–20 min', what: 'Kwadrans w poczekalni. Reakcje alergiczne są rzadkie, ale jeśli się zdarzają, to właśnie wtedy.', you: 'w poczekalni' },
    ],
    after: 'Przez dobę może być senny i mniej jeść. Opuchlizna na karku znika po kilku dniach. Przypomnienie o następnej dawce przyjdzie SMS-em.',
  },
  {
    slug: 'rtg', name: 'Zdjęcie RTG', img: 'negatoskop', alt: 'Podświetlony negatoskop na ścianie gabinetu', time: '40 min', price: '180–260 zł', lead: 'Kulawizna, kaszel, połknięta zabawka.',
    steps: [
      { t: '0 min', what: 'Decydujemy, czy potrzebna jest lekka sedacja. Spokojnym zwierzętom nie podajemy.', you: 'przy stole' },
      { t: '10 min', what: 'Układamy pacjenta na stole i robimy zdjęcia, zwykle dwa, z boku i z góry. Każde trwa ułamek sekundy.', you: 'za drzwiami, ze względu na promieniowanie' },
      { t: '20 min', what: 'Oglądamy zdjęcia razem na negatoskopie. Pokazujemy palcem, co widać, a czego nie.', you: 'w gabinecie, przy lampie' },
      { t: '35 min', what: 'Po sedacji czekamy, aż pacjent stanie pewnie na łapach. Potem do domu.', you: 'obok, na kocu' },
    ],
    after: 'Zdjęcia wysyłamy mailem w pełnej rozdzielczości. Możesz je zabrać do innego lekarza, są Twoje.',
  },
  {
    slug: 'zeby', name: 'Zęby w narkozie', img: 'zeby', alt: 'Lekarka zagląda królikowi do pyszczka, opiekun trzyma go w ręczniku', time: 'pół dnia', price: '650–1300 zł', lead: 'Kamień, ból przy jedzeniu, zapach z pyska.',
    steps: [
      { t: 'dzień wcześniej', what: 'Badanie i krew, żeby bezpiecznie dobrać narkozę. Podajemy widełki ceny, zależne od liczby zębów do usunięcia.', you: 'przy stole' },
      { t: 'wieczorem', what: 'Ostatni posiłek do 22:00. Woda zostaje cały czas. Króliki i gryzonie jedzą normalnie.', you: 'w domu' },
      { t: '8:00', what: 'Przyjęcie. Wenflon w łapkę, podpisujesz zgodę i jedziesz. Nie musisz czekać na miejscu.', you: 'przy stole, potem w domu' },
      { t: '9:00–11:00', what: 'Narkoza, RTG zębów, usuwanie kamienia, ewentualne ekstrakcje. Anestezjolog patrzy tylko na oddech i serce.', you: 'w domu' },
      { t: 'zaraz potem', what: 'Dzwonimy do Ciebie, zanim zaczniesz się martwić: jak poszło i ile zębów zostało.', you: 'przy telefonie' },
      { t: '15:00–17:00', what: 'Wybudzanie pod kocem i odbiór. Dostajesz zdjęcia zębów przed i po oraz miękkie jedzenie na wieczór.', you: 'przy kocu' },
    ],
    after: 'Kontrola po 10 dniach jest w cenie. Jeśli coś zostanie poza widełkami, dzwonimy z pytaniem, zanim to zrobimy.',
  },
  {
    slug: 'pazury', name: 'Obcinanie pazurów', img: 'pazury', alt: 'Lekarka obcina pazury psu, opiekunka trzyma go za łapę', time: '10 min', price: '40 zł', lead: 'Bez umawiania, w godzinach przychodni.',
    steps: [
      { t: '0 min', what: 'Jedna osoba trzyma, druga obcina. Jeśli wolisz trzymać Ty, robimy to we dwoje.', you: 'przy stole' },
      { t: '2 min', what: 'Tniemy po kawałku, przy ciemnych pazurach z latarką, żeby nie trafić w naczynie.', you: 'przy stole' },
      { t: 'w razie stresu', what: 'Robimy przerwę na smaczek i oddech. Jeśli dalej się boi, kończymy innym razem. Nie walczymy.', you: 'przy stole' },
    ],
    after: 'Większość psów potrzebuje tego co 4–6 tygodni. Pokażemy Ci, jak robić to w domu, jeśli chcesz.',
  },
  {
    slug: 'zabieg', name: 'Kastracja i sterylizacja', img: 'wybudzenie', alt: 'Pies w kołnierzu leży pod kocem z wenflonem w łapie', time: 'cały dzień', price: 'kot 380–520 zł, pies 700–1400 zł', lead: 'Zaplanowany zabieg w narkozie.',
    steps: [
      { t: 'tydzień wcześniej', what: 'Wizyta kwalifikacyjna i badanie krwi. Ustalamy dokładną cenę według wagi.', you: 'przy stole' },
      { t: 'wieczorem', what: 'Ostatni posiłek do 22:00, woda do rana.', you: 'w domu' },
      { t: '8:00', what: 'Przyjęcie, wenflon, zgoda. Kot przyjeżdża w transporterze, pies na smyczy.', you: 'przy stole, potem w domu' },
      { t: '10:00', what: 'Zabieg. U kota trwa 20–40 minut, u psa do godziny.', you: 'w domu' },
      { t: 'zaraz potem', what: 'Telefon od lekarza: jak poszło, kiedy odbiór.', you: 'przy telefonie' },
      { t: '15:00–18:00', what: 'Wybudzanie pod kocem, w ciszy. Odbiór, kołnierz albo ubranko, leki przeciwbólowe na 3 dni.', you: 'przy kocu' },
    ],
    after: 'Kontrola i zdjęcie szwów po 10 dniach są w cenie. Przez pierwszą noc możesz dzwonić na dyżur.',
  },
];

export const TEAM = [
  { img: 'z-halina', name: 'dr Halina Bednarz', role: 'założycielka, choroby wewnętrzne', line: 'Pod lampą od 1998 roku. Koty jej ufają, nikt nie wie dlaczego.', alt: 'Lekarka z siwymi włosami trzyma rudego kota' },
  { img: 'z-marek', name: 'dr Marek Zieliński', role: 'chirurgia, dyżury nocne', line: 'Bierze noce, bo lubi ciszę. Operuje przy Radiu Jazz.', alt: 'Lekarz z brodą w granatowym stroju, ręce skrzyżowane' },
  { img: 'z-ola', name: 'dr Ola Nowicka', role: 'stomatologia, króliki i gryzonie', line: 'Zagląda do pyszczków, do których nikt inny nie zagląda.', alt: 'Lekarka w granatowym stroju przytula królika' },
  { img: 'z-kuba', name: 'lek. wet. Kuba Kamiński', role: 'zwierzęta egzotyczne, szczenięta', line: 'Żółwie, chomiki i każdy szczeniak, który przychodzi pierwszy raz.', alt: 'Młody lekarz trzyma żółwia' },
  { img: 'noc-recepcja', name: 'Zuza Pawlak', role: 'recepcja nocna', line: 'Odbiera telefon o trzeciej w nocy i mówi spokojnie, co robić.', alt: 'Recepcjonistka w nocy pije kawę za ladą' },
];

export const TRIAGE: [string, 'now' | 'today' | 'wait', string][] = [
  ['Ciężko oddycha albo oddycha pyskiem (kot)', 'now', 'Jedź od razu. Kot, który oddycha pyskiem, to zawsze stan pilny.'],
  ['Ma wzdęty brzuch i próbuje wymiotować (duży pies)', 'now', 'Jedź od razu. To może być skręt żołądka, liczą się minuty.'],
  ['Zjadł coś trującego', 'now', 'Zadzwoń z drogi i weź opakowanie. Nie wywołuj wymiotów na własną rękę.'],
  ['Kocur siedzi w kuwecie i nic z tego', 'now', 'Jedź od razu. Zatkana cewka moczowa zagraża życiu.'],
  ['Kuleje, ale chodzi', 'today', 'Przyjedź jutro rano, bez nerwów. Do tego czasu ogranicz spacery.'],
  ['Zwymiotował raz, je i pije', 'wait', 'Obserwuj do rana. Jeśli wymioty wrócą albo przestanie pić, zadzwoń.'],
];

export const PRICES: [string, [string, string][]][] = [
  ['Wizyty', [['Badanie ogólne', '150 zł'], ['Wizyta kontrolna', '110 zł'], ['Wizyta na dyżurze nocnym (22–8)', '260 zł'], ['Obcinanie pazurów', '40 zł']]],
  ['Profilaktyka', [['Szczepienie', '120–160 zł'], ['Czip z rejestracją', '120 zł'], ['Odrobaczanie', 'od 40 zł'], ['Badanie krwi (morfologia i biochemia)', '220 zł']]],
  ['Diagnostyka', [['Zdjęcie RTG', '180–260 zł'], ['USG jamy brzusznej', '260 zł'], ['Echo serca', '350 zł']]],
  ['Zabiegi', [['Zęby w narkozie', '650–1300 zł'], ['Kastracja i sterylizacja kota', '380–520 zł'], ['Kastracja i sterylizacja psa', '700–1400 zł'], ['Hospitalizacja (doba)', '180 zł']]],
  ['Pożegnanie', [['Eutanazja w gabinecie', '300 zł'], ['Eutanazja w domu (Kraków)', '500 zł'], ['Kremacja indywidualna', '450–900 zł'], ['Kremacja wspólna', '200–350 zł'], ['Odcisk łapy w glinie', 'bez opłaty']]],
];
