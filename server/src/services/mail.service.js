import nodemailer from 'nodemailer';
import { env } from '../config/env.js';

const { host, port, user, password, fromName } = env.smtp;

const transporter = nodemailer.createTransport({
  host,
  port,
  secure: port === 465,
  requireTLS: port === 587,
  auth: { user, pass: password },
  connectionTimeout: 10_000,
  greetingTimeout: 10_000,
  socketTimeout: 20_000,
});

const layout = (title, content) => `<!doctype html>
<html lang="tr">
  <body style="margin:0;padding:32px 16px;background:#ffffff;color:#14201f;font-family:'Segoe UI',Helvetica,Arial,sans-serif;font-size:16px;line-height:1.5">
    <div style="max-width:440px;margin:0 auto">
      <div style="padding:20px 24px;background:#123c3a;color:#ffffff;font-size:24px;letter-spacing:-1px">desran<span style="color:#d08a5c">.</span></div>
      <div style="padding:32px 24px;border:1px solid #d5dcda;border-top:0">
        <h1 style="margin:0 0 12px;font-size:22px;font-weight:600">${title}</h1>
        ${content}
      </div>
    </div>
  </body>
</html>`;

const send = ({ to, subject, text, html }) =>
  transporter.sendMail({ from: { name: fromName, address: user }, to, subject, text, html });

export const verifyConnection = () => transporter.verify();

export const sendVerificationCode = ({ to, code, ttlMinutes }) =>
  send({
    to,
    subject: `${code} desran onay kodun`,
    text: `desran onay kodun: ${code}\n\nKod ${ttlMinutes} dakika geçerli. Bu kaydı sen yapmadıysan bu e-postayı yok sayabilirsin.`,
    html: layout(
      'E-postanı onayla',
      `<p style="margin:0 0 20px">Hesabını açmak için bu kodu gir:</p>
        <p style="margin:0 0 20px;font-size:34px;font-weight:600;letter-spacing:8px;color:#123c3a">${code}</p>
        <p style="margin:0;font-size:14px;color:#56635f">Kod ${ttlMinutes} dakika geçerli. Bu kaydı sen yapmadıysan bu e-postayı yok sayabilirsin.</p>`,
    ),
  });

export const sendPasswordReset = ({ to, url, ttlMinutes }) =>
  send({
    to,
    subject: 'desran şifreni sıfırla',
    text: `Yeni şifre belirlemek için bağlantıyı aç:\n${url}\n\nBağlantı ${ttlMinutes} dakika geçerli. Bunu sen istemediysen bu e-postayı yok sayabilirsin, şifren değişmez.`,
    html: layout(
      'Şifreni sıfırla',
      `<p style="margin:0 0 20px">Yeni bir şifre belirlemek için düğmeye bas.</p>
        <p style="margin:0 0 20px"><a href="${url}" style="display:inline-block;padding:13px 24px;background:#123c3a;color:#ffffff;font-weight:600;text-decoration:none;border-radius:2px">Yeni şifre belirle</a></p>
        <p style="margin:0;font-size:14px;color:#56635f">Bağlantı ${ttlMinutes} dakika geçerli. Bunu sen istemediysen bu e-postayı yok sayabilirsin, şifren değişmez.</p>`,
    ),
  });
