import nodemailer from 'nodemailer';

const DEFAULT_ADDRESS = 'office@panda.ba';
const SENDER_NAME = 'Knjigovodstveni biro Panda';

// Sprečava da tekst iz forme ubaci HTML u email
export const escapeHtml = (value: unknown): string =>
  String(value ?? '')
    .slice(0, 5000)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');

export const escapeList = (value: unknown): string =>
  Array.isArray(value) ? value.map(escapeHtml).join(', ') : escapeHtml(value);

const isEmail = (value: unknown): value is string =>
  typeof value === 'string' && value.length < 255 && /^[^\s@,;<>"]+@[^\s@,;<>"]+\.[^\s@,;<>"]+$/.test(value);

interface FormEmails {
  clientEmail?: unknown;
  admin: { subject: string; html: string };
  confirmation: { subject: string; html: string };
}

export async function sendFormEmails({ clientEmail, admin, confirmation }: FormEmails) {
  const { SMTP_HOST, SMTP_USER, SMTP_PASS } = process.env;
  if (!SMTP_HOST || !SMTP_USER || !SMTP_PASS) {
    throw new Error('Nedostaju SMTP_HOST, SMTP_USER ili SMTP_PASS u okruženju (.env.local).');
  }

  const port = parseInt(process.env.SMTP_PORT || '465', 10);
  const transporter = nodemailer.createTransport({
    host: SMTP_HOST,
    port,
    secure: port === 465, // 465 = SSL/TLS, 587 = STARTTLS
    auth: { user: SMTP_USER, pass: SMTP_PASS },
    connectionTimeout: 15000,
  });

  const from = { name: SENDER_NAME, address: process.env.FROM_EMAIL || DEFAULT_ADDRESS };
  const to = process.env.ADMIN_EMAIL || DEFAULT_ADDRESS;
  const client = isEmail(clientEmail) ? clientEmail : undefined;

  // Upit za biro: "Odgovori" ide direktno klijentu
  await transporter.sendMail({
    from,
    to,
    replyTo: client,
    subject: admin.subject.replace(/[\r\n]+/g, ' ').slice(0, 200),
    html: admin.html,
  });

  // Potvrda klijentu: ako ne uspije, upit je ipak stigao, pa ne prijavljujemo grešku
  if (client) {
    try {
      await transporter.sendMail({ from, to: client, replyTo: to, ...confirmation });
    } catch (error) {
      console.error('Potvrda klijentu nije poslana:', error);
    }
  }
}
