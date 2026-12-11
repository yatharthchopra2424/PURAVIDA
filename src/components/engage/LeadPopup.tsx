"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { X } from "lucide-react";
import { MiniQuoteForm } from "@/components/engage/MiniQuoteForm";
import { CONSENT_EVENT, readConsent } from "@/lib/consent";
import { track } from "@/lib/track";

const KEY = "pv_popup";
const DAY = 86_400_000;

function snoozed() {
  try {
    const until = Number(localStorage.getItem(KEY) ?? 0);
    return Date.now() < until;
  } catch {
    return false;
  }
}
function snooze(days: number) {
  try {
    localStorage.setItem(KEY, String(Date.now() + days * DAY));
  } catch {}
}

/**
 * One quote pop-up, shown at most once per visitor per week.
 *
 * Opens on the first of: 45 s on the page, 60% scroll on a guide or
 * product page (people who read that far are interested), or the pointer
 * leaving through the top of the window on a desktop (exit intent).
 * It waits for the privacy notice to be answered, never opens over the quote drawer or
 * another dialog, never on /contact, and is dismissed with Esc, the close
 * button, a click outside, or "Not now". Dismissed: 7 days. Sent: 30 days.
 */
export function LeadPopup() {
  const pathname = usePathname();
  const reduce = useReducedMotion();
  const [open, setOpen] = useState(false);
  const [ready, setReady] = useState(false);
  const dialogRef = useRef<HTMLDivElement>(null);
  const opener = useRef<Element | null>(null);

  const eligible = !pathname.startsWith("/x-admin") && pathname !== "/contact";

  // Wait for the privacy choice.
  useEffect(() => {
    const check = () => setReady(readConsent() !== null);
    check();
    window.addEventListener(CONSENT_EVENT, check);
    return () => window.removeEventListener(CONSENT_EVENT, check);
  }, []);

  const show = useCallback(() => {
    if (snoozed() || document.querySelector('[role="dialog"]')) return;
    opener.current = document.activeElement;
    setOpen(true);
    track("popup_view");
  }, []);

  useEffect(() => {
    if (!eligible || !ready || snoozed()) return;
    const timer = setTimeout(show, 45_000);

    const onScroll = () => {
      const h = document.documentElement.scrollHeight - innerHeight;
      if (h > 600 && scrollY / h > 0.6 && /^\/(guides|products)\//.test(location.pathname)) show();
    };
    const onLeave = (e: MouseEvent) => {
      if (e.clientY <= 0 && !e.relatedTarget && matchMedia("(hover: hover)").matches) show();
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    document.addEventListener("mouseout", onLeave);
    return () => {
      clearTimeout(timer);
      window.removeEventListener("scroll", onScroll);
      document.removeEventListener("mouseout", onLeave);
    };
  }, [eligible, ready, show, pathname]);

  const close = useCallback((days = 7) => {
    snooze(days);
    setOpen(false);
    (opener.current as HTMLElement | null)?.focus?.();
  }, []);

  // Esc to close + keep Tab inside the dialog.
  useEffect(() => {
    if (!open) return;
    dialogRef.current?.querySelector<HTMLElement>("textarea, input, button")?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key !== "Tab") return;
      const nodes = dialogRef.current?.querySelectorAll<HTMLElement>('button, a[href], input:not([tabindex="-1"]), textarea, select');
      if (!nodes?.length) return;
      const first = nodes[0];
      const last = nodes[nodes.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open, close]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-[80] flex items-end justify-center bg-gray-950/50 p-0 sm:items-center sm:p-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onMouseDown={(e) => {
            if (e.target === e.currentTarget) close();
          }}
        >
          <motion.div
            ref={dialogRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby="lead-popup-title"
            initial={reduce ? { opacity: 0 } : { opacity: 0, y: 24, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={reduce ? { opacity: 0 } : { opacity: 0, y: 16 }}
            transition={{ duration: 0.25, ease: [0.23, 1, 0.32, 1] }}
            className="max-h-[100dvh] w-full overflow-y-auto rounded-t-3xl bg-white p-6 shadow-2xl sm:max-w-md sm:rounded-3xl"
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <h2 id="lead-popup-title" className="font-heading text-xl font-bold leading-snug text-gray-900">
                  Buying extracts or oleoresins in bulk?
                </h2>
                <p className="mt-1 text-sm leading-relaxed text-gray-600">
                  Tell us the product and quantity. You get a written quote within one business day, for India or export.
                </p>
              </div>
              <button type="button" onClick={() => close()} aria-label="Close" className="-mr-2 -mt-2 flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-full text-gray-500 hover:bg-gray-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald">
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>
            <div className="mt-4">
              <MiniQuoteForm source="popup" onDone={() => snooze(30)} />
            </div>
            <button type="button" onClick={() => close()} className="mx-auto mt-3 block min-h-11 px-4 text-sm font-semibold text-gray-500 underline-offset-4 hover:text-gray-800 hover:underline">
              Not now
            </button>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
