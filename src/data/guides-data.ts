export interface GuideStep {
  text: string; // **tekst** se prikazuje podebljano
  items?: { text: string; note?: string }[];
}

export interface Guide {
  slug: string;
  cardTitle: [string, string];
  icon: string;
  title: string;
  heading: string;
  intro?: string[];
  stepsTitle: string;
  groups: { title?: string; steps: GuideStep[] }[];
  note?: { title: string; text: string };
  outro?: string[];
}

const guides_data: Guide[] = [
  {
    slug: "registrovanje-sp",
    cardTitle: ["Registrovanje", "SP"],
    icon: "fal fa-user-tie",
    title: "Registrovanje SP",
    heading: "Kako registrovati zanatsko-preduzetničku djelatnost i postati samostalni preduzetnik (SP)?",
    stepsTitle: "Koraci do registracije",
    groups: [
      {
        steps: [
          { text: "Odabrati **djelatnost** iz Liste preduzetničkih djelatnosti (Sl. glasnik br. 116/2018)" },
          {
            text: "**Zahtjev za registraciju preduzetnika** podnijeti Odjeljenju za privredu gradske (opštinske) službe. Prilozi:",
            items: [
              { text: "Uvjerenje da ne postoji pravosnažna zabrana obavljanja djelatnosti", note: "Osnovni sud" },
              { text: "Uvjerenje da ne postoji dug u registru novčanih kazni BiH", note: "Osnovni sud" },
              { text: "Uvjerenje o izmirenim poreskim obavezama", note: "Poreska uprava RS" },
              { text: "Ovjerena kopija lične karte" },
              { text: "Dokaz o uplati takse za registraciju preduzetnika" },
              { text: "Ugovor o osnivanju ortačke radnje", note: "sačinjava se i ovjerava kod notara ukoliko postoji više lica osnivača" },
            ],
          },
          { text: "**Rješenje o registraciji preduzetnika i JIB** (jedinstveni identifikacioni broj Poreske uprave) preuzeti u Odjeljenju za privredu gradske (opštinske) službe" },
          { text: "**Izrada pečata** na osnovu izdatog Rješenja" },
          { text: "**Ugovor o vođenju poslovnih knjiga** zaključiti sa odabranim knjigovodstvenim biroom" },
          { text: "**Prijava Poreskoj upravi RS** biće obavljena od strane knjigovodstvenog biroa, najkasnije u roku od 5 dana od dana izdavanja Rješenja" },
          { text: "**Transakcioni račun** za obavljanje platnih transakcija preduzetničke djelatnosti otvoriti u banci" },
        ],
      },
    ],
    note: {
      title: "Fiskalizacija i prijava u sistem PDV-a",
      text: "Biće obavljene uz pomoć knjigovodstvenog biroa, zavisno od djelatnosti i procjene o visini ostvarenog godišnjeg prometa, kao i ostale aktivnosti neophodne za otpočinjanje Vašeg rada kao preduzetnika.",
    },
  },
  {
    slug: "osnivanje-doo",
    cardTitle: ["Osnivanje", "DOO"],
    icon: "fal fa-briefcase",
    title: "Osnivanje DOO",
    heading: "Kako osnovati firmu i registrovati je kao društvo ograničene odgovornosti (DOO)?",
    intro: [
      "Pretpostavimo da ste odlučili osnovati društvo ograničene odgovornosti, ali Vam nije jasno koji su koraci neophodni da biste završili sve što treba i registrovali firmu?",
    ],
    stepsTitle: "Osnovni koraci",
    groups: [
      {
        title: "Priprema",
        steps: [
          { text: "Osmislite adekvatan **naziv firme**" },
          { text: "Pronađite **djelatnost** u šifarniku djelatnosti" },
        ],
      },
      {
        title: "Dokumenta i osnivački kapital",
        steps: [
          { text: "Donesite **Odluku o osnivanju** privrednog društva" },
          { text: "Zatim donesite **Odluku o imenovanju direktora**" },
          { text: "**Izjavu o prihvatanju funkcije direktora** i **OP obrazac** direktora uradite kod odabranog notara" },
          { text: "Ovjerite **prepis lične karte za osnivača/direktora**" },
          { text: "Pripremite **Uvjerenje o izmirenim poreskim obavezama za osnivača**" },
          { text: "Pripremite i **Uvjerenje o mjestu prebivališta za osnivača/direktora**" },
          { text: "U odabranoj banci uplatite osnivački kapital i preuzmite **Potvrdu o uplati osnivačkog kapitala**" },
        ],
      },
      {
        title: "Registracija",
        steps: [
          { text: "Razmislite da li želite dobrovoljni **ulazak u PDV sistem**" },
          { text: "Ostaje još da APIF-u bude predata **Prijava za registraciju poslovnih subjekata**" },
          { text: "Preuzmite **Rješenje o osnivanju firme**" },
          { text: "Nakon toga **jedinstveni identifikacioni broj (JIB)** dobijate u Poreskoj upravi Republike Srpske" },
        ],
      },
      {
        title: "Početak rada",
        steps: [
          { text: "**Izradite pečat firme**" },
          { text: "Otvorite **transakcioni račun** u banci" },
          { text: "Angažujte računovođu, **mi predlažemo da to bude knjigovodstveni biro „Panda“**" },
        ],
      },
    ],
    note: {
      title: "Bez naknade za naš rad",
      text: "Predlažemo Vam da ove korake zajedno prođemo, bez naknade za naš rad, ukoliko odaberete knjigovodstveni biro „Panda“ za dalje vođenje brige o vašim poslovnim knjigama.",
    },
    outro: [
      "Svi navedeni koraci zahtijevaju dosta pažnje i poznavanje detalja koji su važni da bi postupak registracije protekao što jednostavnije i sa što manje troškova.",
      "Tu smo da vas posavjetujemo oko svega i otklonimo nepotrebne glavobolje.",
    ],
  },
  {
    slug: "osnivanje-zev",
    cardTitle: ["Osnivanje", "ZEV"],
    icon: "fal fa-building",
    title: "Osnivanje ZEV",
    heading: "Kako osnovati Zajednicu etažnih vlasnika (ZEV)?",
    intro: [
      "Osnivanje Zajednice etažnih vlasnika može da zvuči dosta komplikovano, posebno ako vlasnici stanova i poslovnih prostora nisu svjesni koje su koristi koje bi mogli da ostvare za sebe ukoliko to urade.",
      "Stvari su po tom pitanju vrlo jednostavne... ono što ne može postići pojedinac, svi udruženi zajedno, vjerovatno mogu... Na primjer, ne dozvoliti trećim licima da određenim činjenjem ili nečinjenjem narušavaju kvalitet života stanara zgrade, neuporedivo se efikasnije boriti za svoje interese pravnim putem, pa čak, ako zatreba, i u odnosu prema članovima Zajednice, koji ne ispunjavaju svoje obaveze.",
      "Osnovni zadatak Zajednice etažnih vlasnika je kvalitetno upravljanje zajedničkim dijelovima zgrade, čime se održava i štiti imovina svakog od pojedinačnih etažnih vlasnika, a da bi to bilo završeno, potrebno je ispuniti sljedeće osnovne uslove:",
    ],
    stepsTitle: "Osnovni uslovi",
    groups: [
      {
        steps: [
          { text: "Održati **osnivačku skupštinu** i donijeti odluku o osnivanju ZEV-a sa natpolovičnom većinom etažnih vlasnika" },
          { text: "Zaključiti **ugovor o osnivanju ZEV-a**, koji će potpisati najmanje 51% etažnih vlasnika" },
          { text: "Imenovati **predsjednika skupštine ZEV-a** i, po potrebi, Upravni odbor ZEV-a" },
          { text: "Ispuniti **obrasce za registraciju ZEV-a** i predati ih u nadležnu kancelariju organa lokalne samouprave sa potrebnom pratećom dokumentacijom" },
        ],
      },
    ],
    note: {
      title: "Registracija je i zakonska obaveza",
      text: "Registracija Zajednice etažnih vlasnika kao pravnog lica, pored toga što je korisna, je i obavezna prema Zakonu o održavanju zgrada (Službeni glasnik Republike Srpske br. 101/11). Izbjegavanje uspostave Zajednice može dovesti do imenovanja privremenog zastupnika etažnih vlasnika od strane organa lokalne samouprave, kao lica koji će taj posao prinudno obaviti u ime stanara, što podrazumijeva nepotrebne troškove.",
    },
    outro: [
      "Svaki od navedenih koraka podrazumijeva određene detalje o kojima treba voditi računa. Dozvolite nam da Vam pomognemo svojim profesionalnim i ličnim iskustvom.",
    ],
  },
  {
    slug: "registrovanje-udruzenja",
    cardTitle: ["Registrovanje", "Udruženja"],
    icon: "fal fa-users",
    title: "Registrovanje udruženja",
    heading: "Kako registrovati Udruženje građana?",
    intro: [
      "Ukoliko želite registrovati Udruženje građana, potrebno je da pripremite sljedeća dokumenta:",
    ],
    stepsTitle: "Potrebna dokumenta",
    groups: [
      {
        steps: [
          { text: "**Spisak osnivača** sa njihovim ličnim podacima (najmanje 3 lica mogu osnovati Udruženje)" },
          { text: "**Zapisnik sa osnivačke Skupštine**" },
          { text: "**Odluka o osnivanju Udruženja građana**" },
          { text: "**Statut Udruženja građana** sa definisanim svim elementima neophodnim za funkcionisanje Udruženja, u skladu sa Zakonom o udruženjima i fondacijama RS (Sl. glasnik RS br. 52/01) i specifičnim potrebama Udruženja" },
          { text: "**Odluka o izboru lica ovlaštenog za zastupanje i predstavljanje** Udruženja" },
          { text: "**OP obrazac** lica ovlaštenog za zastupanje i predstavljanje" },
        ],
      },
    ],
    note: {
      title: "Zahtjev za registraciju",
      text: "Kada pripremite neophodna dokumenta, možete podnijeti Zahtjev za registraciju na protokol Osnovnog suda, uz uplatu takse od 300 KM.",
    },
    outro: [
      "Na raspolaganju smo Vam savjetodavno i praktično za izradu obrazaca gore navedenih dokumenata.",
    ],
  },
];

export default guides_data;
