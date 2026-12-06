import type { Metadata } from "next";
import Link from "next/link";
import { Phone } from "lucide-react";
import { bodoni_moda } from "../ui/fonts";
import CamoTorchSection from "../components/CamoTorchSection";
import EnquiryButton from "../components/EnquiryButton";
import camoBg from "@/public/camo-bg.png";

// This page has one job: help a family get their child a place. What the school teaches and
// how it prepares children for RIMC and Sainik School lives on Academics, and is linked, not repeated.

export const metadata: Metadata = {
  title: "Admissions | RPS Bal Sainik Vidyalaya",
  description:
    "Admission for 2027 at RPS Bal Sainik Vidyalaya, Nursery to Class 10: how to apply and the documents to bring.",
};

const steps = [
  {
    title: "Talk to the office",
    text: "Ask whether your child's class has a place for the coming session. Request a callback and the school will ring you.",
  },
  {
    title: "Visit with your child",
    text: "Walk through the campus together before you decide, and pick up the printed prospectus at the office.",
  },
  {
    title: "Bring the documents",
    text: "The office checks them and confirms the place, then tells you the fee and the day your child can start.",
  },
];

// From the school office. Items that appeared in both of the office's lists (the child's
// Aadhaar card, photographs, address proof) are listed once.
type PaperGroup = { title: string; optional?: boolean; papers: { label: string; note?: string }[] };

const paperGroups: PaperGroup[] = [
  {
    title: "From the parents",
    papers: [
      { label: "Father's Aadhaar card" },
      { label: "Mother's Aadhaar card" },
      { label: "Passport-size photographs of father and mother" },
      { label: "Residential address proof" },
      { label: "Parents' mobile numbers and email IDs", note: "Details to fill in on the form" },
      { label: "Parents' occupation details", note: "Details to fill in on the form" },
    ],
  },
  {
    title: "For the child",
    papers: [
      { label: "Birth certificate", note: "Photocopy" },
      { label: "Report card or marksheet of the previous class" },
      { label: "Four recent passport-size photographs" },
    ],
  },
  {
    title: "Only if it applies to your child",
    optional: true,
    papers: [
      { label: "Child's Aadhaar card", note: "Photocopy, if available" },
      { label: "Transfer certificate", note: "Original, if your child is moving from another school" },
      { label: "Migration certificate", note: "Where applicable" },
      { label: "APAAR ID or PEN number", note: "If available" },
      { label: "Previous school ID card", note: "If available" },
      { label: "Caste certificate", note: "If applicable" },
      { label: "Disability certificate", note: "If applicable" },
      { label: "Medical fitness certificate", note: "If the office asks for it" },
    ],
  },
];

const callbackButton =
  "press inline-flex items-center justify-center gap-3 rounded-[8px] bg-linear-180 from-[#8b282b] to-[#812820] px-6 py-3 text-[#faf3ed] font-black hover:shadow-[0_4px_14px_rgba(0,0,0,0.5)] transition-shadow duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F7DF8C]";

export default function Page() {
  return (
    <main className="min-h-screen bg-[#222222]">
      <CamoTorchSection imageSrc={camoBg} className="border-b border-[#F7DF8C]/20" torchSize={320}>
        <section
          aria-labelledby="admissions-title"
          className="px-5 sm:px-8 lg:px-15 pt-36 sm:pt-44 pb-16 sm:pb-24 max-w-4xl mx-auto text-center"
        >
          <h1
            id="admissions-title"
            className={`${bodoni_moda.className} text-4xl sm:text-6xl text-[#F7DF8C] font-bold leading-[1.1] text-balance`}
          >
            Admission for 2027, Nursery to Class 10
          </h1>
          <p className="mx-auto mt-6 max-w-xl text-base sm:text-lg text-[#f9f1e6]/90 font-light leading-relaxed text-pretty">
            A place is confirmed at the school office. Here is what to do, and
            what to bring.
          </p>
          <div className="mt-10">
            <EnquiryButton className={callbackButton}>
              Request a callback
              <Phone className="h-5 w-5" aria-hidden />
            </EnquiryButton>
          </div>
          <p className="mt-6 text-sm sm:text-base text-[#f9f1e6]/75">
            Aiming for RIMC or a Sainik School?{" "}
            <Link href="/academics#road" className="grow-underline font-semibold text-[#F7DF8C]">
              See how we prepare children
            </Link>
          </p>
        </section>
      </CamoTorchSection>

      {/* The three steps are a real sequence, so they are numbered */}
      <section
        id="how-to-apply"
        aria-labelledby="how-to-apply-title"
        className="scroll-mt-24 bg-[#f9f1e6] text-[#222222] px-5 sm:px-8 lg:px-15 py-16 sm:py-24"
      >
        <div className="max-w-6xl mx-auto">
          <h2 id="how-to-apply-title" className={`${bodoni_moda.className} text-3xl sm:text-4xl text-[#8b282b] font-bold`}>
            How to apply
          </h2>
          <ol className="mt-10 sm:mt-14 grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-8">
            {steps.map((step, i) => (
              <li key={step.title} id={i === 1 ? "prospectus" : undefined} className="scroll-mt-28 border-t-2 border-[#8b282b] pt-6">
                <span aria-hidden className={`${bodoni_moda.className} block text-5xl sm:text-6xl leading-none text-[#8b282b]/25`}>
                  {i + 1}
                </span>
                <h3 className={`${bodoni_moda.className} mt-4 text-2xl text-[#222222] font-semibold`}>{step.title}</h3>
                <p className="mt-3 text-base sm:text-lg leading-relaxed text-[#2b2224] text-pretty">{step.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section
        id="papers"
        aria-labelledby="papers-title"
        className="scroll-mt-24 px-5 sm:px-8 lg:px-15 py-16 sm:py-24"
      >
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
            <h2 id="papers-title" className={`${bodoni_moda.className} text-3xl sm:text-4xl text-[#F7DF8C] font-bold`}>
              Documents to bring
            </h2>
            <p className="max-w-md text-base text-[#f9f1e6]/75 leading-relaxed text-pretty">
              Missing one? The office will tell you what can be submitted
              later.{" "}
              <EnquiryButton className="grow-underline font-semibold text-[#F7DF8C]">Ask the office</EnquiryButton>
            </p>
          </div>

          <div className="mt-10 sm:mt-14 grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-8">
            {paperGroups.map((group) => (
              <div key={group.title}>
                <h3
                  className={`${bodoni_moda.className} border-b-2 pb-3 text-xl sm:text-2xl ${
                    group.optional ? "border-[#f9f1e6]/20 text-[#f9f1e6]/75" : "border-[#F7DF8C]/70 text-[#f9f1e6]"
                  }`}
                >
                  {group.title}
                </h3>
                <ul>
                  {group.papers.map((paper) => (
                    <li key={paper.label} className="border-b border-[#f9f1e6]/10 py-3.5">
                      <p className={`text-base sm:text-lg leading-snug ${group.optional ? "text-[#f9f1e6]/80" : "text-[#f9f1e6]"}`}>
                        {paper.label}
                      </p>
                      {paper.note && <p className="mt-0.5 text-sm text-[#f9f1e6]/55">{paper.note}</p>}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
