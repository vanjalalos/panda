# Objava sajta Panda

Next.js 13.4.6. Potreban je hosting koji pokreće **Node.js** (preporuka: 18 ili 20).
Statični hosting nije dovoljan, jer forme koriste API rute `/api/contact` i `/api/price-inquiry`.

## 1. Instalacija i pokretanje

```bash
npm ci
cp .env.example .env.local   # pa upisati prave vrijednosti
npm run build
npm run start                # port 3000; drugi port: npm run start -- -p 8080
```

`npm ci` je obavezan na serveru: `node_modules` sa drugog računara (macOS) ne radi na Linuxu.

## 2. Email

Sve vrijednosti su u varijablama okruženja; kod ne treba mijenjati.

| Varijabla | Šta je | Početna vrijednost |
|---|---|---|
| `SMTP_HOST` | SMTP server | `smtp.titan.email` |
| `SMTP_PORT` | 465 (SSL/TLS) ili 587 (STARTTLS) | `465` |
| `SMTP_USER` | korisnik, obično puna email adresa | `office@panda.ba` |
| `SMTP_PASS` | lozinka za taj nalog | **upisati** |
| `FROM_EMAIL` | adresa pošiljaoca, obično ista kao `SMTP_USER` | `office@panda.ba` |
| `ADMIN_EMAIL` | gdje stižu upiti sa sajta | `office@panda.ba` |

Početne vrijednosti su prijedlog: prema MX zapisima, `panda.ba` koristi Titan (Hostinger).
Radi i svaki drugi SMTP servis. Ako se koristi Titan, u webmailu (Settings) mora biti uključen pristup drugih aplikacija.

Varijable se mogu unijeti i u panelu hostinga umjesto u `.env.local`. Poslije promjene treba ponovo pokrenuti aplikaciju.

## 3. Test emaila

```bash
npm run test:email                      # šalje na ADMIN_EMAIL
npm run test:email -- neko@example.com  # šalje na drugu adresu
```

Komanda ispisuje šta nije u redu ako slanje ne uspije. Zatim na sajtu provjeriti:

- [ ] `/contact`: upit stiže na `ADMIN_EMAIL`, a potvrda na adresu upisanu u formu
- [ ] `/faq` (forma na dnu stranice): isto
- [ ] `/upit-za-cijenu`: isto
- [ ] „Odgovori“ na primljeni upit otvara adresu klijenta
- [ ] poruke ne završavaju u spamu

## 4. Prije puštanja u rad

- [ ] Uključiti HTTPS.

## Docker

`npm run docker:image` pravi image za linux/amd64 i folder `../za-predaju` sa image-om, `panda.env` i uputstvom.
Za arm64 server: `npm run docker:image -- arm64`. Uputstvo za pokretanje je u `docker/UPUTSTVO.md`.
