"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowRight, MessageCircle, Send, X } from "lucide-react";
import { MiniQuoteForm } from "@/components/engage/MiniQuoteForm";
import { SUGGESTIONS } from "@/lib/chat-kb";
import { WhatsAppIcon, whatsappUrl } from "@/components/engage/WhatsAppIcon";
import { track } from "@/lib/track";
import { COMPANY } from "@/lib/constants";

interface Msg {
  from: "bot" | "me";
  text: string;
  links?: { label: string; href: string }[];
  products?: { name: string; href: string; detail: string | null }[];
  quote?: boolean;
}

const GREETING: Msg = {
  from: "bot",
  text: "Hello. I can help you find a product, explain exports, samples and certificates, or start a quote. What do you need?",
};

/**
 * Site assistant for bulk buyers.
 * /api/chat finds the facts first (written FAQ + live catalogue) and an
 * NVIDIA-hosted model words the reply from those facts only; if the model is
 * down it falls back to the FAQ text. A WhatsApp button reaches the sales
 * number directly. Hidden on the admin and on /contact, where the full form
 * and the phone details are already on screen.
 */
export function ChatWidget() {
  const pathname = usePathname();
  const reduce = useReducedMotion();
  const [open, setOpen] = useState(false);
  const [msgs, setMsgs] = useState<Msg[]>([GREETING]);
  const [input, setInput] = useState("");
  const [busy, setBusy] = useState(false);
  const [nudge, setNudge] = useState(false);
  const endRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const launcherRef = useRef<HTMLButtonElement>(null);

  // One quiet nudge per session, after the visitor has had time to read.
  useEffect(() => {
    try {
      if (sessionStorage.getItem("pv_chat_nudged")) return;
    } catch {}
    const t = setTimeout(() => {
      setNudge(true);
      try {
        sessionStorage.setItem("pv_chat_nudged", "1");
      } catch {}
    }, 25_000);
    return () => clearTimeout(t);
  }, []);
  useEffect(() => {
    if (!nudge) return;
    const t = setTimeout(() => setNudge(false), 9_000);
    return () => clearTimeout(t);
  }, [nudge]);

  useEffect(() => {
    endRef.current?.scrollIntoView({ block: "end", behavior: reduce ? "auto" : "smooth" });
  }, [msgs, busy, reduce]);

  useEffect(() => {
    if (open) inputRef.current?.focus();
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        launcherRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  if (pathname.startsWith("/x-admin") || pathname === "/contact") return null;

  // On product pages the phone's sticky "Request quote" bar sits at the bottom.
  const lift = /^\/products\/[^/]+\/[^/]+/.test(pathname);

  const send = async (text: string) => {
    const message = text.trim();
    if (!message || busy) return;
    setMsgs((m) => [...m, { from: "me", text: message }]);
    setInput("");
    setBusy(true);
    track("chat_message");
    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message,
          history: msgs
            .slice(1)
            .slice(-6)
            .map((m) => ({ role: m.from === "me" ? "user" : "assistant", text: m.text.slice(0, 700) })),
        }),
      });
      const data = (await res.json()) as { answer?: string; links?: Msg["links"]; products?: Msg["products"]; offerQuote?: boolean };
      setMsgs((m) => [...m, { from: "bot", text: data.answer ?? "Sorry, I could not answer that. Please use the quote form.", links: data.links, products: data.products, quote: data.offerQuote }]);
    } catch {
      setMsgs((m) => [...m, { from: "bot", text: `I could not reach the server. You can email ${COMPANY.email} or call ${COMPANY.phone}.` }]);
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className={`fixed right-4 z-[60] flex flex-col items-end gap-3 sm:right-6 ${lift ? "bottom-20 lg:bottom-6" : "bottom-4 sm:bottom-6"}`}>
      <AnimatePresence>
        {open && (
          <motion.div
            role="dialog"
            aria-label="PuraVida assistant"
            initial={reduce ? { opacity: 0 } : { opacity: 0, y: 12, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={reduce ? { opacity: 0 } : { opacity: 0, y: 8, scale: 0.97 }}
            transition={{ duration: 0.2, ease: [0.23, 1, 0.32, 1] }}
            style={{ transformOrigin: "bottom right" }}
            className="fixed inset-x-3 bottom-3 flex max-h-[min(36rem,calc(100dvh-1.5rem))] flex-col overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-[0_24px_60px_-16px_rgba(0,0,0,0.35)] sm:absolute sm:inset-auto sm:bottom-16 sm:right-0 sm:w-[22rem]"
          >
            <header className="flex items-center gap-3 bg-emerald-800 px-4 py-3 text-white">
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-white/15" aria-hidden="true">
                <MessageCircle className="h-5 w-5" />
              </span>
              <div className="min-w-0 flex-1">
                <p className="text-sm font-bold leading-tight">PuraVida assistant</p>
                <p className="text-xs text-emerald-100">AI assistant · details confirmed in your quote</p>
              </div>
              <a
                href={whatsappUrl(pathname)}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => track("whatsapp_click", { from: "chat" })}
                aria-label="Continue on WhatsApp (opens in a new tab)"
                className="flex h-10 items-center gap-1.5 rounded-full bg-white/15 px-3 text-xs font-bold hover:bg-white/25 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
              >
                <WhatsAppIcon className="h-4 w-4" /> WhatsApp
              </a>
              <button type="button" onClick={() => setOpen(false)} aria-label="Close chat" className="flex h-10 w-10 items-center justify-center rounded-full hover:bg-white/15 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white">
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </header>

            <div className="flex-1 space-y-3 overflow-y-auto overscroll-contain bg-gray-50 px-3 py-4" aria-live="polite">
              {msgs.map((m, i) => (
                <div key={i} className={m.from === "me" ? "flex justify-end" : "flex justify-start"}>
                  <div className={m.from === "me" ? "max-w-[85%] rounded-2xl rounded-br-md bg-emerald px-3.5 py-2 text-sm text-white" : "max-w-[92%] rounded-2xl rounded-bl-md border border-gray-200 bg-white px-3.5 py-2.5 text-sm text-gray-800"}>
                    <p className="leading-relaxed">{m.text}</p>
                    {m.products && m.products.length > 0 && (
                      <ul className="mt-2 space-y-1">
                        {m.products.map((p) => (
                          <li key={p.href}>
                            <Link href={p.href} onClick={() => setOpen(false)} className="flex min-h-11 items-center justify-between gap-2 rounded-lg bg-emerald-50 px-3 py-1.5 font-semibold text-emerald-800 hover:bg-emerald-100">
                              <span className="min-w-0">
                                <span className="block truncate">{p.name}</span>
                                {p.detail && <span className="block truncate text-xs font-normal text-gray-600">{p.detail}</span>}
                              </span>
                              <ArrowRight className="h-4 w-4 flex-shrink-0" aria-hidden="true" />
                            </Link>
                          </li>
                        ))}
                      </ul>
                    )}
                    {m.links && m.links.length > 0 && (
                      <div className="mt-2 flex flex-wrap gap-1.5">
                        {m.links.map((l) => (
                          <Link key={l.href} href={l.href} onClick={() => setOpen(false)} {...(l.href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})} className="inline-flex min-h-9 items-center rounded-full border border-emerald/30 px-3 text-xs font-semibold text-emerald-800 hover:bg-emerald-50">
                            {l.label}
                          </Link>
                        ))}
                      </div>
                    )}
                    {m.quote && i === msgs.length - 1 && (
                      <details className="mt-3 rounded-xl border border-orange-200 bg-orange-50/60 p-3">
                        <summary className="cursor-pointer text-sm font-bold text-orange-800">Send my details for a quote</summary>
                        <div className="mt-3">
                          <MiniQuoteForm source="chat" compact submitLabel="Send request" />
                        </div>
                      </details>
                    )}
                  </div>
                </div>
              ))}
              {busy && (
                <div className="flex justify-start" role="status" aria-label="Assistant is typing">
                  <div className="flex gap-1 rounded-2xl rounded-bl-md border border-gray-200 bg-white px-4 py-3">
                    {[0, 1, 2].map((d) => (
                      <span key={d} className="h-1.5 w-1.5 animate-bounce rounded-full bg-gray-400 motion-reduce:animate-none" style={{ animationDelay: `${d * 120}ms` }} />
                    ))}
                  </div>
                </div>
              )}
              <div ref={endRef} />
            </div>

            {msgs.length <= 1 && (
              <div className="flex flex-wrap gap-1.5 border-t border-gray-100 bg-white px-3 pt-3">
                {SUGGESTIONS.map((s) => (
                  <button key={s} type="button" onClick={() => send(s)} className="min-h-9 rounded-full border border-gray-200 px-3 text-xs font-semibold text-gray-700 hover:border-emerald hover:text-emerald focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald">
                    {s}
                  </button>
                ))}
              </div>
            )}

            <form
              onSubmit={(e) => {
                e.preventDefault();
                send(input);
              }}
              className="flex items-center gap-2 border-t border-gray-100 bg-white p-3"
            >
              <label htmlFor="chat-input" className="sr-only">
                Your question
              </label>
              <input
                id="chat-input"
                ref={inputRef}
                value={input}
                onChange={(e) => setInput(e.target.value)}
                maxLength={400}
                autoComplete="off"
                placeholder="Ask about a product or export"
                className="h-11 min-w-0 flex-1 rounded-xl border border-gray-300 px-3 text-base placeholder:text-gray-500 focus:border-emerald focus:outline-none focus:ring-2 focus:ring-emerald/30 sm:text-sm"
              />
              <button type="submit" disabled={busy || !input.trim()} aria-label="Send message" className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-xl bg-emerald text-white transition-colors hover:bg-emerald-600 disabled:opacity-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald focus-visible:ring-offset-2">
                <Send className="h-4 w-4" aria-hidden="true" />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {nudge && !open && (
          <motion.p
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="absolute bottom-16 right-0 w-56 rounded-xl border border-gray-200 bg-white p-3 text-sm text-gray-700 shadow-lg"
          >
            Need a quote or a specification? Ask me here.
          </motion.p>
        )}
      </AnimatePresence>

      {!open && (
        <a
          href={whatsappUrl(pathname)}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => track("whatsapp_click", { from: "fab" })}
          aria-label="Chat on WhatsApp (opens in a new tab)"
          className="flex h-12 w-12 items-center justify-center rounded-full bg-[#0b7d4f] text-white shadow-[0_10px_24px_-8px_rgba(11,125,79,0.7)] transition-transform hover:-translate-y-0.5 active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0b7d4f] focus-visible:ring-offset-2"
        >
          <WhatsAppIcon className="h-6 w-6" />
        </a>
      )}

      <button
        ref={launcherRef}
        type="button"
        onClick={() => {
          setOpen((o) => !o);
          setNudge(false);
          if (!open) track("chat_open");
        }}
        aria-expanded={open}
        aria-label={open ? "Close chat" : "Chat with PuraVida"}
        className={`ml-auto flex h-14 items-center gap-2 rounded-full bg-emerald-800 px-5 text-sm font-bold text-white shadow-[0_10px_30px_-8px_rgba(21,94,52,0.7)] transition-transform hover:-translate-y-0.5 active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald focus-visible:ring-offset-2 ${open ? "max-sm:hidden" : ""}`}
      >
        <MessageCircle className="h-5 w-5" aria-hidden="true" />
        <span className="max-sm:sr-only">Chat</span>
      </button>
    </div>
  );
}
