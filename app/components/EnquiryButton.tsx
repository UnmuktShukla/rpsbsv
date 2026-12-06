"use client";

import { useState, type ReactNode } from "react";
import AdmissionForm from "./AdmissionForm";
import type { LeadPurpose } from "@/lib/lead";

// A button that opens the lead form (saved to the database and sent on WhatsApp),
// so server-rendered pages can offer it without becoming client components themselves.
export default function EnquiryButton({
  purpose = "callback",
  className = "",
  children,
}: {
  purpose?: LeadPurpose;
  className?: string;
  children: ReactNode;
}) {
  const [open, setOpen] = useState(false);
  return (
    <>
      <button type="button" onClick={() => setOpen(true)} className={className}>
        {children}
      </button>
      <AdmissionForm open={open} purpose={purpose} onClose={() => setOpen(false)} />
    </>
  );
}
