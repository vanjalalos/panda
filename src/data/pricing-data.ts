import { StaticImageData } from "next/image";
import ugostiteljskiObjekat from "../../public/assets/img/cjenovnik/ugostiteljski-objekat.jpg";
import frizerskiSalon from "../../public/assets/img/cjenovnik/frizerski-salon.jpg";
import taxiPrevoz from "../../public/assets/img/cjenovnik/taxi-prevoz.jpg";
import javniPrevoz from "../../public/assets/img/cjenovnik/autoprevoznici.jpg";
import automehanicar from "../../public/assets/img/cjenovnik/automehanicar.jpg";
import udruzenjeGradjana from "../../public/assets/img/cjenovnik/udruzenje-gradjana.jpg";

export interface PricingItem {
  id: number;
  title: string;
  price: string;
  img: StaticImageData;
  features: string[];
}

// Cijene i stavke se mijenjaju samo ovdje.
const pricing_data: PricingItem[] = [
  {
    id: 1,
    title: "Ugostiteljski objekti (u PDV sistemu)",
    price: "200 KM",
    img: ugostiteljskiObjekat,
    features: [
      "Obračun plata",
      "Izrada kalkulacija",
      "Ispis virmana",
      "Fiskalizacija",
      "Podnošenje prijava poreskoj upravi",
      "Prijava radnika",
      "Savjetovanje",
      "Podnošenje PDV prijava",
      "Podnošenje DPDV prijava",
      "Podnošenje KUF-KIF-a",
      "Podnošenje godišnjeg obračuna",
    ],
  },
  {
    id: 2,
    title: "Ugostiteljski objekti (nisu u PDV-u)",
    price: "150 KM",
    img: ugostiteljskiObjekat,
    features: [
      "Obračun plata",
      "Ispis virmana",
      "Izrada kalkulacija",
      "Fiskalizacija",
      "Podnošenje prijava poreskoj upravi",
      "Prijava radnika",
      "Savjetovanje",
      "Podnošenje godišnjeg obračuna",
    ],
  },
  {
    id: 3,
    title: "Frizerski salon",
    price: "100 KM",
    img: frizerskiSalon,
    features: [
      "Obračun plata",
      "Ispis virmana",
      "Fiskalizacija",
      "Podnošenje prijava poreskoj upravi",
      "Prijava radnika",
      "Savjetovanje",
    ],
  },
  {
    id: 4,
    title: "Taxi prevoz",
    price: "25 KM",
    img: taxiPrevoz,
    features: [
      "Obračun plata",
      "Prijava radnika",
      "Ispis virmana",
      "Podnošenje prijava poreskoj upravi",
      "Podnošenje godišnjih obračuna",
      "Fiskalizacija",
    ],
  },
  {
    id: 5,
    title: "Javni prevoz",
    price: "200 KM",
    img: javniPrevoz,
    features: [
      "Obračun plata",
      "Ispis virmana",
      "Fiskalizacija",
      "Podnošenje prijava poreskoj upravi",
      "Prijava radnika",
      "Savjetovanje",
      "Podnošenje PDV prijava",
      "Podnošenje DPDV prijava",
      "Podnošenje KUF-KIF-a",
      "Podnošenje godišnjeg obračuna",
    ],
  },
  {
    id: 6,
    title: "Automehaničarske radnje",
    price: "100 KM",
    img: automehanicar,
    features: [
      "Obračun plata",
      "Ispis virmana",
      "Fiskalizacija",
      "Podnošenje prijava poreskoj upravi",
      "Prijava radnika",
      "Savjetovanje",
    ],
  },
  {
    id: 7,
    title: "Udruženje građana",
    price: "150 KM",
    img: udruzenjeGradjana,
    features: [
      "Knjiženje izvoda",
      "Podnošenje obračuna APIF-u",
      "Prijava radnika",
      "Podnošenje poreskih prijava",
      "Savjetovanje",
    ],
  },
];

export default pricing_data;
