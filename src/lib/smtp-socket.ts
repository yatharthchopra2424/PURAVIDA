/**
 * Minimal SMTP client for Cloudflare Workers.
 *
 * nodemailer cannot open TLS connections inside a Worker (node:tls fails
 * with "proxy request failed, cannot connect"), but the Workers socket API
 * (cloudflare:sockets) connects fine. So on Workers nodemailer only builds
 * the message (headers, encoding, attachments) and this file delivers it:
 * EHLO, AUTH PLAIN, MAIL FROM, RCPT TO, DATA, QUIT.
 *
 * `connect` is put on globalThis by worker.ts, the Worker entry, because the
 * `cloudflare:sockets` module only exists in the Workers runtime and cannot
 * be imported by the Next.js build.
 */

type CfSocket = {
  readable: ReadableStream<Uint8Array>;
  writable: WritableStream<Uint8Array>;
  opened: Promise<unknown>;
  startTls(): CfSocket;
  close(): Promise<void>;
};
type CfConnect = (
  address: { hostname: string; port: number },
  options?: { secureTransport?: "off" | "on" | "starttls"; allowHalfOpen?: boolean }
) => CfSocket;

export interface SmtpServer {
  host: string;
  port: number;
  /** true = TLS from the first byte (port 465); false = STARTTLS upgrade (port 587). */
  secure: boolean;
  user: string;
  pass: string;
}

const TIMEOUT_MS = 20_000;

function getConnect(): CfConnect {
  const connect = (globalThis as { __cfSocketConnect?: CfConnect }).__cfSocketConnect;
  if (!connect) throw new Error("Workers socket API is not available in this runtime.");
  return connect;
}

/** Reads SMTP replies line by line from a socket. */
class SmtpSession {
  private socket: CfSocket;
  private reader!: ReadableStreamDefaultReader<Uint8Array>;
  private writer!: WritableStreamDefaultWriter<Uint8Array>;
  private buffer = "";
  private decoder = new TextDecoder();
  private encoder = new TextEncoder();

  constructor(socket: CfSocket) {
    this.socket = socket;
    this.attach();
  }

  private attach() {
    this.reader = this.socket.readable.getReader();
    this.writer = this.socket.writable.getWriter();
  }

  /** Switches to TLS after a successful STARTTLS command. */
  upgrade() {
    this.reader.releaseLock();
    this.writer.releaseLock();
    this.socket = this.socket.startTls();
    this.buffer = "";
    this.attach();
  }

  private async readLine(): Promise<string> {
    const deadline = Date.now() + TIMEOUT_MS;
    for (;;) {
      const nl = this.buffer.indexOf("\n");
      if (nl >= 0) {
        const line = this.buffer.slice(0, nl).replace(/\r$/, "");
        this.buffer = this.buffer.slice(nl + 1);
        return line;
      }
      const left = deadline - Date.now();
      if (left <= 0) throw new Error("SMTP server did not answer in time.");
      const chunk = await Promise.race([
        this.reader.read(),
        new Promise<never>((_, reject) => setTimeout(() => reject(new Error("SMTP server did not answer in time.")), left)),
      ]);
      if (chunk.done) throw new Error("SMTP connection closed unexpectedly.");
      this.buffer += this.decoder.decode(chunk.value, { stream: true });
    }
  }

  /** Reads one (possibly multi-line) reply and checks its code. */
  async expect(codes: number[], step: string): Promise<string[]> {
    const lines: string[] = [];
    for (;;) {
      const line = await this.readLine();
      lines.push(line);
      if (line.length < 4 || line[3] !== "-") break;
    }
    const code = Number(lines[lines.length - 1].slice(0, 3));
    if (!codes.includes(code)) {
      throw new Error(`SMTP ${step} failed: ${lines.join(" | ").slice(0, 200)}`);
    }
    return lines;
  }

  async write(text: string) {
    await this.writer.write(this.encoder.encode(text));
  }

  async command(line: string, codes: number[], step: string) {
    await this.write(`${line}\r\n`);
    return this.expect(codes, step);
  }

  async close() {
    try {
      await this.write("QUIT\r\n");
    } catch {
      /* the server may already have closed */
    }
    try {
      await this.socket.close();
    } catch {
      /* ignore */
    }
  }
}

const b64 = (s: string) => Buffer.from(s, "utf8").toString("base64");

/** Opens a session, says hello and logs in. */
async function open(server: SmtpServer): Promise<SmtpSession> {
  const socket = getConnect()(
    { hostname: server.host, port: server.port },
    { secureTransport: server.secure ? "on" : "starttls", allowHalfOpen: false }
  );
  const session = new SmtpSession(socket);
  try {
    await session.expect([220], "greeting");
    const helloName = server.user.split("@")[1] || "localhost";
    const ehlo = await session.command(`EHLO ${helloName}`, [250], "EHLO");
    if (!server.secure) {
      if (!ehlo.some((l) => /STARTTLS/i.test(l))) throw new Error("SMTP server does not offer STARTTLS.");
      await session.command("STARTTLS", [220], "STARTTLS");
      session.upgrade();
      await session.command(`EHLO ${helloName}`, [250], "EHLO after STARTTLS");
    }
    await session.command(`AUTH PLAIN ${b64(`\u0000${server.user}\u0000${server.pass}`)}`, [235], "login");
    return session;
  } catch (err) {
    await session.close();
    throw err;
  }
}

/** Connects and logs in, then disconnects. Sends nothing. */
export async function verifySmtp(server: SmtpServer): Promise<void> {
  const session = await open(server);
  await session.close();
}

/** Sends one ready-made RFC 5322 message. */
export async function sendRawSmtp(
  server: SmtpServer,
  envelope: { from: string; to: string[] },
  message: string
): Promise<void> {
  const session = await open(server);
  try {
    await session.command(`MAIL FROM:<${envelope.from}>`, [250], "MAIL FROM");
    for (const rcpt of envelope.to) {
      await session.command(`RCPT TO:<${rcpt}>`, [250, 251], "RCPT TO");
    }
    await session.command("DATA", [354], "DATA");
    // CRLF line endings, and a leading dot doubled (RFC 5321 section 4.5.2).
    const body = message.replace(/\r?\n/g, "\r\n").replace(/^\./gm, "..");
    const CHUNK = 64 * 1024;
    for (let i = 0; i < body.length; i += CHUNK) await session.write(body.slice(i, i + CHUNK));
    await session.command(`${body.endsWith("\r\n") ? "" : "\r\n"}.`, [250], "message body");
  } finally {
    await session.close();
  }
}
