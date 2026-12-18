// Skriveno polje protiv spama: ljudi ga ne vide, a botovi ga obično popune.
export const HONEYPOT_FIELD = 'fax_broj';

export const readHoneypot = (form: HTMLFormElement): string =>
  String(new FormData(form).get(HONEYPOT_FIELD) ?? '');

export const isSpam = (body: Record<string, unknown> | null): boolean =>
  Boolean(body?.[HONEYPOT_FIELD]);
