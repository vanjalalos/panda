# Sajt Panda: pokretanje Docker image-a

U folderu su:

- `panda-sajt.tar.gz`: Docker image (platforma: __PLATFORMA__)
- `panda.env`: podešavanja za email

## 1. Podesiti email

Otvoriti `panda.env` i upisati prave vrijednosti, prije svega `SMTP_PASS` (lozinku).
Bez ovoga sajt radi, ali forme ne šalju upite.
Ako se koristi Titan, u njegovim podešavanjima mora biti uključen pristup drugih aplikacija.

## 2. Pokrenuti sajt

```bash
docker load -i panda-sajt.tar.gz
docker run -d --name panda --restart unless-stopped -p 3000:3000 --env-file panda.env panda-sajt:latest
```

Sajt je na portu 3000. Za domen i HTTPS ispred njega treba reverse proxy (npr. Nginx, Caddy ili Traefik).

## 3. Testirati email

```bash
docker exec panda npm run test:email
```

Komanda šalje testnu poruku na `ADMIN_EMAIL` i ispisuje šta nije u redu ako ne uspije.
Za drugu adresu: `docker exec panda npm run test:email -- neko@example.com`

Zatim na sajtu poslati sve tri forme i provjeriti da upit stiže na `ADMIN_EMAIL`, a potvrda klijentu:

- [ ] `/contact`
- [ ] `/faq` (forma na dnu)
- [ ] `/upit-za-cijenu`

## Promjena podešavanja ili nova verzija

Poslije izmjene `panda.env` (`docker restart` nije dovoljan) ili kad stigne novi image:

```bash
docker load -i panda-sajt.tar.gz     # samo za novu verziju
docker rm -f panda
docker run -d --name panda --restart unless-stopped -p 3000:3000 --env-file panda.env panda-sajt:latest
```

Kod nove verzije zadržati postojeći, popunjeni `panda.env`.

## Ako nešto ne radi

`docker logs panda` pokazuje greške. Ako piše `exec format error`, image nije za procesor tog servera: javite da li je server amd64 ili arm64.
