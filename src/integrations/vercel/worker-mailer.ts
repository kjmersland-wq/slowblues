// Drop-in for the `worker-mailer` package on Vercel (Node.js runtime).
// worker-mailer needs `cloudflare:sockets`, which only exists inside Cloudflare
// Workers, so vite.config.ts aliases "worker-mailer" to this file when building
// for Vercel. Same call shape as WorkerMailer.send(), backed by nodemailer.
import nodemailer from "nodemailer";

type Address = { name?: string; email: string };
type Options = {
  host: string;
  port: number;
  secure?: boolean;
  credentials?: { username: string; password: string };
  authType?: string;
};
type Message = {
  from: Address;
  to: Address | Address[];
  reply?: Address;
  subject: string;
  text?: string;
  html?: string;
};

const fmt = (a: Address) => (a.name ? { name: a.name, address: a.email } : a.email);

export const WorkerMailer = {
  async send(options: Options, message: Message): Promise<void> {
    const transport = nodemailer.createTransport({
      host: options.host,
      port: options.port,
      secure: options.secure ?? options.port === 465,
      auth: options.credentials
        ? { user: options.credentials.username, pass: options.credentials.password }
        : undefined,
    });
    await transport.sendMail({
      from: fmt(message.from),
      to: (Array.isArray(message.to) ? message.to : [message.to]).map(fmt),
      replyTo: message.reply ? fmt(message.reply) : undefined,
      subject: message.subject,
      text: message.text,
      html: message.html,
    });
  },
};
