// Lead form rules, shared by the form (to show errors as the parent types) and the API
// (which never trusts the browser). Keep both sides on these functions so they can't drift.

export type LeadPurpose = "callback" | "exam";

export const examOptions = ["Sainik School", "RIMC", "NDA", "Not sure yet"] as const;

export const MAX_CHILDREN = 5;

export type ChildInput = { name: string; age: string; exam?: string };

export type LeadInput = {
  purpose: LeadPurpose;
  parentName: string;
  phoneNumber: string;
  students: ChildInput[];
  website?: string; // honeypot: hidden from people, filled in only by bots
};

export type Lead = {
  parentName: string;
  phoneNumber: string; // 10 digits, no country code
  students: { name: string; age: number; exam?: string }[];
};

// Field name -> message. Child fields are keyed "students.<index>.<field>".
export type LeadErrors = Record<string, string>;

// Accepts what parents actually type: spaces, dashes, brackets, +91, 91 or a leading 0.
export function normalisePhone(raw: string): string {
  let digits = raw.replace(/[\s\-().]/g, "");
  if (digits.startsWith("+91")) digits = digits.slice(3);
  else if (digits.length === 12 && digits.startsWith("91")) digits = digits.slice(2);
  else if (digits.length === 11 && digits.startsWith("0")) digits = digits.slice(1);
  return digits;
}

const namePattern = /^[\p{L}][\p{L}\p{M} .'-]*$/u;

export function validateLead(input: LeadInput): { lead: Lead; errors: null } | { lead: null; errors: LeadErrors } {
  const errors: LeadErrors = {};

  const parentName = (input.parentName ?? "").trim().replace(/\s+/g, " ");
  if (!parentName) errors.parentName = "Enter your name.";
  else if (parentName.length < 2 || parentName.length > 80 || !namePattern.test(parentName))
    errors.parentName = "Enter a name using letters only.";

  const phoneNumber = normalisePhone(input.phoneNumber ?? "");
  if (!phoneNumber) errors.phoneNumber = "Enter a mobile number so we can call you.";
  else if (!/^[6-9]\d{9}$/.test(phoneNumber)) errors.phoneNumber = "Enter a 10-digit Indian mobile number.";

  const children = Array.isArray(input.students) ? input.students : [];
  if (children.length === 0) errors.students = "Add at least one child.";
  if (children.length > MAX_CHILDREN) errors.students = `You can add up to ${MAX_CHILDREN} children.`;

  const students = children.slice(0, MAX_CHILDREN).map((child, i) => {
    const name = (child?.name ?? "").trim().replace(/\s+/g, " ");
    if (!name) errors[`students.${i}.name`] = "Enter the child's name.";
    else if (name.length > 60 || !namePattern.test(name)) errors[`students.${i}.name`] = "Use letters only.";

    const ageText = String(child?.age ?? "").trim();
    const age = Number(ageText);
    if (!ageText) errors[`students.${i}.age`] = "Enter the child's age.";
    else if (!Number.isInteger(age) || age < 2 || age > 18) errors[`students.${i}.age`] = "Enter an age from 2 to 18.";

    const exam = child?.exam?.trim() || undefined;
    if (input.purpose === "exam" && !exam) errors[`students.${i}.exam`] = "Choose an exam, or Not sure yet.";
    else if (exam && !(examOptions as readonly string[]).includes(exam)) errors[`students.${i}.exam`] = "Choose an exam from the list.";

    return { name, age, ...(input.purpose === "exam" && exam ? { exam } : {}) };
  });

  if (Object.keys(errors).length) return { lead: null, errors };
  return { lead: { parentName, phoneNumber, students }, errors: null };
}

// The school's WhatsApp number, with country code and digits only (e.g. 919876543210). When set,
// sending the form also opens WhatsApp on the parent's phone with their details typed in, ready
// to send to this number. It's free: the parent sends the message themselves.
export const schoolWhatsApp = (process.env.NEXT_PUBLIC_SCHOOL_WHATSAPP ?? "").replace(/\D/g, "");

export function whatsAppMessage(lead: Lead, purpose: LeadPurpose): string {
  const ask =
    purpose === "exam"
      ? "I'd like guidance on preparing my child for the entrance exams."
      : "I'd like a call back about admissions.";
  const children = lead.students.map(
    (c) => `${c.name}, age ${c.age}${c.exam ? `, preparing for ${c.exam}` : ""}`,
  );
  return [
    `Hello RPS Bal Sainik Vidyalaya. ${ask}`,
    "",
    `Name: ${lead.parentName}`,
    `Phone: +91 ${lead.phoneNumber}`,
    children.length === 1 ? `Child: ${children[0]}` : `Children:\n${children.map((c) => `- ${c}`).join("\n")}`,
  ].join("\n");
}

export function whatsAppLink(lead: Lead, purpose: LeadPurpose): string | null {
  if (!schoolWhatsApp) return null;
  return `https://wa.me/${schoolWhatsApp}?text=${encodeURIComponent(whatsAppMessage(lead, purpose))}`;
}
