"use client";

import { useEffect, useId, useRef, useState, useSyncExternalStore, type FormEvent } from "react";
import { createPortal } from "react-dom";
import { AlertCircle, CheckCircle2, Loader2, MessageCircle, Plus, X } from "lucide-react";
import { bodoni_moda } from "../ui/fonts";
import Turnstile, { turnstileSiteKey } from "./Turnstile";
import { MAX_CHILDREN, examOptions, schoolWhatsApp, validateLead, whatsAppLink, type ChildInput, type LeadPurpose } from "@/lib/lead";

type AdmissionFormProps = {
  open: boolean;
  onClose: () => void;
  // "exam" asks for exam guidance: a different title, a line on what happens next, and an
  // exam choice for each child. "callback" is the plain Reserve Call form.
  purpose?: LeadPurpose;
};

type Status = "editing" | "sending" | "sent";

const emptyChild = (): ChildInput => ({ name: "", age: "", exam: "" });
const emptyForm = () => ({ parentName: "", phoneNumber: "", students: [emptyChild()], website: "" });

const subscribeNoop = () => () => {};

// A slide-in panel that collects a parent's name, number and their children's details.
// Errors appear for a field once the parent leaves it, or for every field when they try to send,
// and clear as soon as the field is fixed. The rules are the same ones the API checks.
export default function AdmissionForm({ open, onClose, purpose = "callback" }: AdmissionFormProps) {
  const forExam = purpose === "exam";
  const id = useId();
  // The panel is portalled to <body>, which only exists in the browser
  const mounted = useSyncExternalStore(subscribeNoop, () => true, () => false);

  const [form, setForm] = useState(emptyForm);
  const [touched, setTouched] = useState<Record<string, boolean>>({});
  const [triedSubmit, setTriedSubmit] = useState(false);
  const [status, setStatus] = useState<Status>("editing");
  const [serverError, setServerError] = useState("");
  const [botToken, setBotToken] = useState("");
  const [botResetKey, setBotResetKey] = useState(0);
  const [waLink, setWaLink] = useState<string | null>(null);

  const panelRef = useRef<HTMLDivElement>(null);
  const firstFieldRef = useRef<HTMLInputElement>(null);
  const openerRef = useRef<Element | null>(null);

  const liveErrors = validateLead({ ...form, purpose }).errors ?? {};
  const shown = (key: string) => ((triedSubmit || touched[key]) && liveErrors[key]) || "";
  const touch = (key: string) => setTouched((t) => (t[key] ? t : { ...t, [key]: true }));

  const setField = (name: "parentName" | "phoneNumber", value: string) => setForm({ ...form, [name]: value });

  const setChild = (index: number, field: keyof ChildInput, value: string) =>
    setForm({ ...form, students: form.students.map((c, i) => (i === index ? { ...c, [field]: value } : c)) });

  const addChild = () => {
    if (form.students.length < MAX_CHILDREN) setForm({ ...form, students: [...form.students, emptyChild()] });
  };

  const removeChild = (index: number) => setForm({ ...form, students: form.students.filter((_, i) => i !== index) });

  const reset = () => {
    setForm(emptyForm());
    setTouched({});
    setTriedSubmit(false);
    setStatus("editing");
    setServerError("");
    setWaLink(null);
  };

  // Read by the Escape key handler, which is set up once per opening
  const closeRef = useRef<() => void>(() => {});
  const close = () => {
    onClose();
    // After a request is sent, the next visit starts with a blank form
    if (status === "sent") setTimeout(reset, 300);
  };
  useEffect(() => {
    closeRef.current = close;
  });

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (status === "sending") return;
    setTriedSubmit(true);
    setServerError("");

    const first = Object.keys(liveErrors)[0];
    if (first) {
      // Take the parent to the first thing that needs fixing
      panelRef.current?.querySelector<HTMLElement>(`[data-field="${first}"]`)?.focus();
      return;
    }
    if (turnstileSiteKey && !botToken) {
      setServerError("Please wait a moment while we check the form, then send again.");
      return;
    }
    // Open WhatsApp with the details typed in, right away: browsers only allow a new tab
    // during the tap itself, not after waiting for the server
    const link = whatsAppLink(validateLead({ ...form, purpose }).lead!, purpose);
    setWaLink(link);
    if (link) window.open(link, "_blank", "noopener");
    setStatus("sending");

    try {
      const res = await fetch("/api/reserve", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...form, purpose, turnstileToken: botToken }),
      });
      const data = await res.json().catch(() => ({}));
      if (res.ok && data.ok) {
        setStatus("sent");
        return;
      }
      setServerError(data.error || "Your request wasn't sent. Please try again.");
      setStatus("editing");
    } catch {
      setServerError("We couldn't reach the school's server. Check your internet connection and try again.");
      setStatus("editing");
    }
    // Each bot-check token works once, so get a new one for the next try
    setBotResetKey((k) => k + 1);
  }

  // While open: lock page scroll, move focus into the panel, close on Escape,
  // and hand focus back to whatever opened the panel when it closes
  useEffect(() => {
    if (!open) return;
    openerRef.current = document.activeElement;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const t = setTimeout(() => firstFieldRef.current?.focus({ preventScroll: true }), 320);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeRef.current();
    };
    document.addEventListener("keydown", onKey);
    return () => {
      clearTimeout(t);
      document.body.style.overflow = prevOverflow;
      document.removeEventListener("keydown", onKey);
      (openerRef.current as HTMLElement | null)?.focus?.({ preventScroll: true });
    };
  }, [open]);

  if (!mounted) return null;

  const titleId = `${id}-title`;
  const errId = (key: string) => `${id}-${key.replace(/\./g, "-")}-error`;
  const fieldProps = (key: string) => ({
    "data-field": key,
    "aria-invalid": shown(key) ? true : undefined,
    "aria-describedby": shown(key) ? errId(key) : undefined,
    onBlur: () => touch(key),
  });

  const labelCls = "block text-sm font-medium text-[#f9f1e6]/85 mb-1.5";
  const boxCls = (bad: boolean) =>
    `flex items-center w-full rounded-lg border bg-white/[0.06] transition-colors focus-within:border-[#F7DF8C] focus-within:bg-white/[0.09] ${
      bad ? "border-[#f19a9a]" : "border-white/15 hover:border-white/30"
    }`;
  const inputCls = "w-full min-w-0 bg-transparent px-3.5 py-3 text-base text-white outline-none placeholder:text-white/35";
  const errorText = (k: string) =>
    shown(k) ? (
      <p id={errId(k)} className="mt-1.5 flex items-start gap-1.5 text-sm text-[#f5b1b1]">
        <AlertCircle aria-hidden className="mt-0.5 h-3.5 w-3.5 shrink-0" />
        {shown(k)}
      </p>
    ) : null;

  return createPortal(
    <>
      <div
        aria-hidden
        className={`fixed inset-0 z-100 bg-black/55 backdrop-blur-xs transition-opacity duration-300 ease-out ${
          open ? "pointer-events-auto opacity-100" : "pointer-events-none opacity-0"
        }`}
        onClick={open ? close : undefined}
      />

      <div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        inert={!open}
        className={`fixed top-0 right-0 z-100 flex h-dvh w-full sm:w-[30rem] flex-col bg-[#222222] text-white shadow-[-12px_0_40px_rgba(0,0,0,0.4)] transition-transform duration-300 ease-out will-change-transform ${
          open ? "translate-x-0" : "translate-x-full"
        }`}
      >
        {/* Header */}
        <div className="flex items-start justify-between gap-4 border-b border-white/10 px-6 pt-6 pb-5 sm:px-8 sm:pt-8">
          <div>
            <h2 id={titleId} className={`${bodoni_moda.className} text-3xl font-bold text-[#F7DF8C]`}>
              {forExam ? "Exam guidance" : "Request a callback"}
            </h2>
            {status !== "sent" && (
              <p className="mt-2 text-sm leading-relaxed text-white/70 text-pretty">
                {forExam
                  ? "Tell us about your child and the exam you have in mind. We'll call to talk it through."
                  : "Leave your number and someone from the school will call you back."}
              </p>
            )}
          </div>
          <button
            type="button"
            onClick={close}
            aria-label="Close"
            className="-mr-2 -mt-1 grid h-10 w-10 shrink-0 place-items-center rounded-full text-white/80 hover:bg-white/10 hover:text-white focus-visible:outline-2 focus-visible:outline-[#F7DF8C]"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {status === "sent" ? (
          <div role="status" className="flex-1 overflow-y-auto px-6 py-10 sm:px-8">
            <span className="grid h-14 w-14 place-items-center rounded-full bg-[#F7DF8C]/15">
              <CheckCircle2 aria-hidden className="h-8 w-8 text-[#F7DF8C]" />
            </span>
            <h3 className={`${bodoni_moda.className} mt-6 text-3xl text-[#f9f1e6]`}>
              Thank you, {form.parentName.trim().split(" ")[0]}.
            </h3>
            <p className="mt-3 text-base leading-relaxed text-white/75 text-pretty">
              {forExam
                ? "We've received your request for exam guidance. Someone from the school will call you to talk it through."
                : "We've received your request. Someone from the school will call you back."}
            </p>
            {waLink && (
              <div className="mt-6 rounded-xl border border-white/10 bg-white/5 p-4">
                <p className="text-sm leading-relaxed text-white/75">
                  We&apos;ve also opened WhatsApp with your details typed in. Press send there to message the school
                  directly.
                </p>
                <a
                  href={waLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-3 inline-flex items-center gap-2 text-sm font-semibold text-[#F7DF8C] underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F7DF8C]"
                >
                  <MessageCircle aria-hidden className="h-4 w-4" />
                  WhatsApp didn&apos;t open? Open it again
                </a>
              </div>
            )}
            <button
              type="button"
              onClick={close}
              className="press mt-8 w-full sm:w-auto rounded-lg bg-[#F7DF8C] px-6 py-3 font-semibold text-[#222222] hover:bg-[#fae7a6] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F7DF8C]"
            >
              Done
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} noValidate className="flex min-h-0 flex-1 flex-col">
            <div className="flex-1 overflow-y-auto px-6 py-6 sm:px-8">
              {/* Hidden from people; bots that fill it in are ignored */}
              <div aria-hidden className="absolute -left-[9999px] h-px w-px overflow-hidden">
                <label>
                  Website
                  <input tabIndex={-1} autoComplete="off" value={form.website} onChange={(e) => setForm({ ...form, website: e.target.value })} />
                </label>
              </div>

              {/* Parent */}
              <div className="space-y-5">
                <div>
                  <label htmlFor={`${id}-parent`} className={labelCls}>Your name</label>
                  <div className={boxCls(!!shown("parentName"))}>
                    <input
                      ref={firstFieldRef}
                      id={`${id}-parent`}
                      name="parentName"
                      autoComplete="name"
                      placeholder="e.g. Asha Verma"
                      value={form.parentName}
                      onChange={(e) => setField("parentName", e.target.value)}
                      className={inputCls}
                      {...fieldProps("parentName")}
                    />
                  </div>
                  {errorText("parentName")}
                </div>

                <div>
                  <label htmlFor={`${id}-phone`} className={labelCls}>Mobile number</label>
                  <div className={boxCls(!!shown("phoneNumber"))}>
                    <span aria-hidden className="pl-3.5 pr-1 text-base text-white/60">+91</span>
                    <input
                      id={`${id}-phone`}
                      name="phoneNumber"
                      type="tel"
                      inputMode="tel"
                      autoComplete="tel-national"
                      placeholder="98765 43210"
                      value={form.phoneNumber}
                      // "+91" is already shown in front of the box, so drop it if typed or autofilled
                      onChange={(e) => setField("phoneNumber", e.target.value.replace(/^\s*\+91[\s-]*/, ""))}
                      className={`${inputCls} pl-1.5`}
                      {...fieldProps("phoneNumber")}
                    />
                  </div>
                  {errorText("phoneNumber") ?? (
                    <p className="mt-1.5 text-sm text-white/45">We&apos;ll call you on this number.</p>
                  )}
                </div>
              </div>

              {/* Children */}
              <fieldset className="mt-8">
                <legend className={`${bodoni_moda.className} text-xl font-bold text-[#f9f1e6]`}>
                  About your {form.students.length > 1 ? "children" : "child"}
                </legend>
                {errorText("students")}

                <div className="mt-4 space-y-4">
                  {form.students.map((child, index) => {
                    const k = (f: string) => `students.${index}.${f}`;
                    const many = form.students.length > 1;
                    return (
                      <div key={index} className="rounded-xl border border-white/10 bg-white/[0.03] p-4">
                        {many && (
                          <div className="mb-3 flex items-center justify-between">
                            <p className="text-sm font-semibold text-[#F7DF8C]">Child {index + 1}</p>
                            <button
                              type="button"
                              onClick={() => removeChild(index)}
                              className="rounded px-1 text-sm text-white/60 hover:text-white focus-visible:outline-2 focus-visible:outline-[#F7DF8C]"
                            >
                              Remove
                            </button>
                          </div>
                        )}

                        <div className="grid grid-cols-[1fr_5.5rem] gap-3">
                          <div className="min-w-0">
                            <label htmlFor={`${id}-c${index}-name`} className={labelCls}>Name</label>
                            <div className={boxCls(!!shown(k("name")))}>
                              <input
                                id={`${id}-c${index}-name`}
                                autoComplete="off"
                                placeholder="Child's name"
                                value={child.name}
                                onChange={(e) => setChild(index, "name", e.target.value)}
                                className={inputCls}
                                {...fieldProps(k("name"))}
                              />
                            </div>
                          </div>
                          <div>
                            <label htmlFor={`${id}-c${index}-age`} className={labelCls}>Age</label>
                            <div className={boxCls(!!shown(k("age")))}>
                              <input
                                id={`${id}-c${index}-age`}
                                inputMode="numeric"
                                maxLength={2}
                                placeholder="8"
                                value={child.age}
                                onChange={(e) => setChild(index, "age", e.target.value.replace(/\D/g, ""))}
                                className={inputCls}
                                {...fieldProps(k("age"))}
                              />
                            </div>
                          </div>
                        </div>
                        {errorText(k("name"))}
                        {errorText(k("age"))}

                        {forExam && (
                          <div
                            role="radiogroup"
                            aria-labelledby={`${id}-c${index}-exam-label`}
                            aria-describedby={shown(k("exam")) ? errId(k("exam")) : undefined}
                            className="mt-4"
                          >
                            <p id={`${id}-c${index}-exam-label`} className={labelCls}>Which exam?</p>
                            <div className="grid grid-cols-2 gap-2">
                              {examOptions.map((x, xi) => {
                                const picked = child.exam === x;
                                return (
                                  <button
                                    key={x}
                                    type="button"
                                    role="radio"
                                    aria-checked={picked}
                                    data-field={xi === 0 ? k("exam") : undefined}
                                    onClick={() => setChild(index, "exam", x)}
                                    className={`rounded-lg border px-3 py-2.5 text-sm transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F7DF8C] ${
                                      picked
                                        ? "border-[#F7DF8C] bg-[#F7DF8C] font-semibold text-[#222222]"
                                        : `bg-white/[0.04] text-white/85 hover:border-white/40 ${shown(k("exam")) ? "border-[#f19a9a]" : "border-white/15"}`
                                    }`}
                                  >
                                    {x}
                                  </button>
                                );
                              })}
                            </div>
                            {errorText(k("exam"))}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>

                {form.students.length < MAX_CHILDREN && (
                  <button
                    type="button"
                    onClick={addChild}
                    className="mt-4 flex w-full items-center justify-center gap-2 rounded-xl border border-dashed border-white/25 py-3 text-sm text-white/80 hover:border-[#F7DF8C] hover:text-[#F7DF8C] focus-visible:outline-2 focus-visible:outline-[#F7DF8C]"
                  >
                    <Plus aria-hidden className="h-4 w-4" />
                    Add another child
                  </button>
                )}
              </fieldset>
            </div>

            {/* Footer stays in view so the send button is always within reach */}
            <div className="border-t border-white/10 bg-[#222222] px-6 py-4 sm:px-8 sm:py-5">
              {serverError && (
                <p role="alert" className="mb-3 flex items-start gap-2 rounded-lg border border-[#f19a9a]/40 bg-[#f19a9a]/10 px-3.5 py-3 text-sm text-[#f9d3d3]">
                  <AlertCircle aria-hidden className="mt-0.5 h-4 w-4 shrink-0" />
                  {serverError}
                </p>
              )}
              <Turnstile onToken={setBotToken} resetKey={botResetKey} />
              <button
                type="submit"
                disabled={status === "sending"}
                className="press flex w-full items-center justify-center gap-2 rounded-lg bg-[#F7DF8C] px-6 py-3.5 text-base font-semibold text-[#222222] hover:bg-[#fae7a6] disabled:cursor-wait disabled:opacity-70 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F7DF8C]"
              >
                {status === "sending" ? (
                  <Loader2 aria-hidden className="h-4 w-4 animate-spin" />
                ) : (
                  schoolWhatsApp && <MessageCircle aria-hidden className="h-4 w-4" />
                )}
                {status === "sending"
                  ? "Sending…"
                  : schoolWhatsApp
                    ? "Send on WhatsApp"
                    : forExam
                      ? "Request a call about exams"
                      : "Request a callback"}
              </button>
              <p className="mt-2.5 text-center text-xs text-white/45">
                {schoolWhatsApp
                  ? "Opens WhatsApp with your details typed in. Just press send. We use them only to contact you about admissions."
                  : "We use these details only to call you about admissions."}
              </p>
            </div>
          </form>
        )}
      </div>
    </>,
    document.body
  );
}
