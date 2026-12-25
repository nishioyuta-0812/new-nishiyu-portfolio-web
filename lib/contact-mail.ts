export const CONTACT_EMAIL = 'yutanishi0812@gmail.com';

interface ContactValues {
  name: string;
  email: string;
  subject: string;
  message: string;
}

export const buildMailBody = ({ name, email, message }: ContactValues) =>
  `お名前: ${name}\nメールアドレス: ${email}\n\n${message}`;

// mailto: では + が空白に戻らないので、URLSearchParams は使わない。改行は CRLF にそろえる
const encode = (text: string) => encodeURIComponent(text.replace(/\r?\n/g, '\r\n'));

export const buildMailtoUrl = (values: ContactValues) =>
  `mailto:${CONTACT_EMAIL}?subject=${encode(values.subject)}&body=${encode(buildMailBody(values))}`;
