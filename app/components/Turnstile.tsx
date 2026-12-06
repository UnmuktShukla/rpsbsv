"use client";

import { useEffect, useRef } from "react";

// Cloudflare Turnstile: a bot check that most people never see. It shows a checkbox only when
// Cloudflare isn't sure about the visitor. Off unless NEXT_PUBLIC_TURNSTILE_SITE_KEY is set;
// the API checks the token with TURNSTILE_SECRET_KEY. Setup: docs/lead-form-security.md.

export const turnstileSiteKey = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY || "";

type TurnstileApi = {
  render: (el: HTMLElement, options: Record<string, unknown>) => string;
  reset: (widgetId: string) => void;
  remove: (widgetId: string) => void;
};
declare global {
  interface Window {
    turnstile?: TurnstileApi;
  }
}

const scriptSrc = "https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit";
let scriptPromise: Promise<void> | null = null;

function loadScript(): Promise<void> {
  if (window.turnstile) return Promise.resolve();
  scriptPromise ??= new Promise((resolve, reject) => {
    const s = document.createElement("script");
    s.src = scriptSrc;
    s.async = true;
    s.onload = () => resolve();
    s.onerror = () => {
      scriptPromise = null;
      reject(new Error("Turnstile failed to load"));
    };
    document.head.appendChild(s);
  });
  return scriptPromise;
}

// Renders the check and reports its token (or "" when it expires or fails). Change `resetKey`
// to get a fresh token: each one can be used only once.
export default function Turnstile({ onToken, resetKey }: { onToken: (token: string) => void; resetKey: number }) {
  const boxRef = useRef<HTMLDivElement>(null);
  const widgetRef = useRef<string | null>(null);
  const onTokenRef = useRef(onToken);
  useEffect(() => {
    onTokenRef.current = onToken;
  });

  useEffect(() => {
    if (!turnstileSiteKey) return;
    let cancelled = false;
    loadScript()
      .then(() => {
        if (cancelled || !boxRef.current || !window.turnstile) return;
        widgetRef.current = window.turnstile.render(boxRef.current, {
          sitekey: turnstileSiteKey,
          theme: "dark",
          appearance: "interaction-only",
          action: "lead_form",
          callback: (t: string) => onTokenRef.current(t),
          "expired-callback": () => onTokenRef.current(""),
          "error-callback": () => onTokenRef.current(""),
        });
      })
      .catch(() => onTokenRef.current(""));
    return () => {
      cancelled = true;
      if (widgetRef.current && window.turnstile) window.turnstile.remove(widgetRef.current);
      widgetRef.current = null;
    };
  }, []);

  useEffect(() => {
    if (resetKey && widgetRef.current && window.turnstile) {
      onTokenRef.current("");
      window.turnstile.reset(widgetRef.current);
    }
  }, [resetKey]);

  if (!turnstileSiteKey) return null;
  return <div ref={boxRef} className="mb-3 flex justify-center empty:mb-0" />;
}
