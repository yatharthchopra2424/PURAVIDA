"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Button } from "@/components/ui/Button";
import { readConsent, saveConsent } from "@/lib/consent";

/**
 * Small, non-blocking consent notice (bottom-left, never a wall).
 * "Accept" keeps analytics on; "Essential only" turns all measuring off.
 * Both buttons have equal weight in size and are one tap each.
 */
export function CookieConsent() {
  const pathname = usePathname();
  const reduce = useReducedMotion();
  const [show, setShow] = useState(false);

  useEffect(() => {
    if (readConsent() !== null) return;
    const t = setTimeout(() => setShow(true), 1200);
    return () => clearTimeout(t);
  }, []);

  if (pathname.startsWith("/x-admin")) return null;

  const choose = (v: "all" | "essential") => {
    saveConsent(v);
    setShow(false);
  };

  return (
    <AnimatePresence>
      {show && (
        <motion.section
          role="region"
          aria-label="Privacy choices"
          initial={reduce ? { opacity: 0 } : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25, ease: [0.23, 1, 0.32, 1] }}
          className="fixed bottom-3 left-3 right-3 z-[70] max-w-md rounded-2xl border border-gray-200 bg-white p-3.5 shadow-[0_16px_48px_-12px_rgba(0,0,0,0.3)] sm:bottom-5 sm:p-4 sm:left-5 sm:right-auto"
        >
          <p className="text-sm font-bold text-gray-900">Your privacy</p>
          <p className="mt-1 text-[13px] leading-snug text-gray-600">
            Privacy-friendly visit counts and your quote list on this device. No advertising cookies, nothing that identifies you.
          </p>
          <div className="mt-3 grid grid-cols-2 gap-2">
            <Button variant="outline" size="sm" onClick={() => choose("essential")}>
              Essential only
            </Button>
            <Button variant="secondary" size="sm" onClick={() => choose("all")}>
              Accept
            </Button>
          </div>
        </motion.section>
      )}
    </AnimatePresence>
  );
}
