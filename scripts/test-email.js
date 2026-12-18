// Provjera email podešavanja: npm run test:email [adresa]
// Bez adrese, testna poruka ide na ADMIN_EMAIL.
const { loadEnvConfig } = require('@next/env');
const nodemailer = require('nodemailer');

loadEnvConfig(process.cwd(), process.env.NODE_ENV !== 'production', { info() {}, error: console.error });

const { SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS, FROM_EMAIL, ADMIN_EMAIL } = process.env;
const missing = Object.entries({ SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS, FROM_EMAIL, ADMIN_EMAIL })
  .filter(([, value]) => !value || value === 'UPISATI_LOZINKU')
  .map(([name]) => name);

if (missing.length) {
  console.error('Nisu podešene varijable: ' + missing.join(', ') + '. Pogledajte .env.example.');
  process.exit(1);
}

const hints = {
  EAUTH: 'Server je odbio prijavu. Provjerite SMTP_USER i SMTP_PASS i da li je na nalogu dozvoljen pristup drugih aplikacija (SMTP).',
  ESOCKET: 'Veza nije uspjela. Provjerite SMTP_HOST i SMTP_PORT (465 = SSL, 587 = STARTTLS).',
  ECONNECTION: 'Veza nije uspjela. Provjerite SMTP_HOST i SMTP_PORT i da li hosting dozvoljava odlazni SMTP.',
  ETIMEDOUT: 'Server ne odgovara. Hosting možda blokira odlazni SMTP; probajte drugi port.',
  EDNS: 'SMTP_HOST ne postoji. Provjerite naziv servera.',
  EENVELOPE: 'Server je odbio adresu. FROM_EMAIL obično mora biti ista kao SMTP_USER.',
};

(async () => {
  const port = parseInt(SMTP_PORT, 10);
  const to = process.argv[2] || ADMIN_EMAIL;
  const transporter = nodemailer.createTransport({
    host: SMTP_HOST,
    port,
    secure: port === 465,
    auth: { user: SMTP_USER, pass: SMTP_PASS },
    connectionTimeout: 15000,
  });

  console.log(`Server: ${SMTP_HOST}:${port}, korisnik: ${SMTP_USER}`);
  try {
    await transporter.verify();
    console.log('OK: prijava na server je uspjela.');
    await transporter.sendMail({
      from: { name: 'Knjigovodstveni biro Panda', address: FROM_EMAIL },
      to,
      subject: 'Test emaila sa sajta Panda',
      text: 'Email podešavanja rade. Slova: č ć ž š đ.',
    });
    console.log(`OK: testna poruka je poslana na ${to}. Provjerite i spam.`);
  } catch (error) {
    console.error(`GREŠKA (${error.code || 'nepoznato'}): ${error.message}`);
    if (hints[error.code]) console.error(hints[error.code]);
    process.exit(1);
  }
})();
