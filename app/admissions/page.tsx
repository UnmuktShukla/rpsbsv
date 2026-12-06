import type { Metadata } from "next";
import Image from "next/image";
import { bodoni_moda } from "../ui/fonts";
import CamoTorchSection from "../components/CamoTorchSection";
import campusImage from "@/public/campus.png";
import camoBg from "@/public/camo-bg.png";
import camoBanner from "@/public/camo-banner.png";

export const metadata: Metadata = {
  title: "Admissions | RPS Bal Sainik Vidyalaya",
  description:
    "Admissions at RPS Bal Sainik Vidyalaya, a co-educational CBSE school for Classes 1 to 8, established in 2019.",
};

const steps = [
  {
    title: "Talk to the office",
    text: "Ask which classes have places for the coming session.",
  },
  {
    title: "Visit the campus",
    text: "Walk through the school with your child before you decide.",
  },
  {
    title: "Submit the papers",
    text: "A place is confirmed only after the office has reviewed them.",
  },
  {
    title: "Join the school",
    text: "The office then tells you the fee and the day your child can start.",
  },
];

const documents = [
  "Birth certificate",
  "Aadhaar card of the child, if you have it",
  "Last report card or transfer certificate",
  "Two passport-size photographs",
  "Address proof",
  "Parent or guardian photo ID",
];

export default function Page() {
  return (
    <main className="min-h-screen bg-[#222222]">
      <CamoTorchSection
        imageSrc={camoBg}
        className="border-y border-[#F7DF8C]/20"
        torchSize={320}
      >
        <section
          aria-labelledby="admissions-intro-heading"
          className="px-5 sm:px-8 lg:px-15 pt-36 sm:pt-40 pb-14 sm:pb-20 max-w-4xl mx-auto text-center"
        >
          <h1
            id="admissions-intro-heading"
            className={`${bodoni_moda.className} text-3xl sm:text-4xl text-[#F7DF8C] font-bold mb-8`}
          >
            Applications are open
          </h1>
          <p
            className={`${bodoni_moda.className} text-xl sm:text-2xl text-white font-medium leading-relaxed mb-8`}
          >
            A co-educational CBSE school for Classes 1 to 8, established in
            2019.
          </p>
          <div className="mx-auto mb-8 h-px w-24 bg-gradient-to-r from-transparent via-[#F7DF8C] to-transparent" />
          <p className="text-base sm:text-lg text-[#f9f1e6]/90 font-light leading-relaxed">
            Admission for the next academic year is completed at the school
            office. Ask which classes have places, then visit the campus with
            your child.
          </p>
        </section>
      </CamoTorchSection>

      <section
        aria-labelledby="who-can-apply-heading"
        className="px-5 sm:px-8 lg:px-15 py-14 sm:py-20"
      >
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center">
          <div className="order-2 lg:order-1">
            <p className="text-xs tracking-[0.25em] text-[#8b282b] uppercase mb-3">
              Who can apply
            </p>
            <h2
              id="who-can-apply-heading"
              className={`${bodoni_moda.className} text-3xl sm:text-4xl text-[#F7DF8C] font-bold mb-2`}
            >
              Classes 1 to 8
            </h2>
            <h3
              className={`${bodoni_moda.className} text-xl sm:text-2xl text-[#f9f1e6] font-medium mb-6`}
            >
              Co-educational, CBSE,
              <br />
              established in 2019
            </h3>
            <div className="space-y-5 text-base sm:text-lg text-[#f9f1e6]/90 font-light leading-relaxed">
              <p>
                Families may apply for a place from Class 1 through Class 8.
                Boys and girls study together, and the curriculum follows CBSE.
              </p>
              <p>
                The school opened in 2019. The office confirms whether a class
                still has room for the coming session.
              </p>
              <p>
                Visit the campus before you decide. A walk through the school,
                with your child, is part of how a family chooses.
              </p>
            </div>
          </div>

          <figure className="order-1 lg:order-2 mx-auto w-full max-w-md lg:max-w-none">
            <div className="relative aspect-[3/2] w-full overflow-hidden rounded-2xl border-2 border-[#F7DF8C]/40 shadow-2xl bg-[#1a1a1a]">
              <Image
                src={campusImage}
                alt="The gate of RPS Bal Sainik Vidyalaya"
                fill
                className="object-cover object-[center_45%]"
                sizes="(max-width: 1024px) 100vw, 40vw"
                priority
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#222222]/70 via-transparent to-transparent" />
            </div>
            <figcaption
              className={`${bodoni_moda.className} mt-4 text-center text-[#F7DF8C] text-lg`}
            >
              The campus
            </figcaption>
          </figure>
        </div>
      </section>

      <div className="px-5 sm:px-8 lg:px-15">
        <div className="max-w-6xl mx-auto h-px bg-gradient-to-r from-transparent via-[#8b282b] to-transparent" />
      </div>

      <section
        id="how-to-apply"
        aria-labelledby="how-to-apply-heading"
        className="scroll-mt-28 px-5 sm:px-8 lg:px-15 py-14 sm:py-20"
      >
        <div className="max-w-6xl mx-auto">
          <p className="text-xs tracking-[0.25em] text-[#8b282b] uppercase mb-3">
            The process
          </p>
          <h2
            id="how-to-apply-heading"
            className={`${bodoni_moda.className} text-3xl sm:text-4xl text-[#F7DF8C] font-bold mb-4`}
          >
            How to apply
          </h2>
          <p className="max-w-2xl text-base sm:text-lg text-[#f9f1e6]/90 font-light leading-relaxed mb-4">
            Admission happens at the school office, in this order.
          </p>

          <ol>
            {steps.map((step) => (
              <li
                key={step.title}
                className="grid grid-cols-1 lg:grid-cols-12 gap-3 lg:gap-16 py-8 border-t border-[#8b282b]/50 first:border-t-0 first:pt-6"
              >
                <h3
                  className={`${bodoni_moda.className} lg:col-span-4 text-xl sm:text-2xl text-[#f9f1e6] font-medium`}
                >
                  {step.title}
                </h3>
                <p className="lg:col-span-8 text-base sm:text-lg text-[#f9f1e6]/90 font-light leading-relaxed lg:pt-1">
                  {step.text}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <div className="px-5 sm:px-8 lg:px-15">
        <div className="max-w-6xl mx-auto h-px bg-gradient-to-r from-transparent via-[#8b282b] to-transparent" />
      </div>

      <section
        id="papers"
        aria-labelledby="documents-heading"
        className="scroll-mt-28 px-5 sm:px-8 lg:px-15 py-14 sm:py-20"
      >
        <div className="max-w-6xl mx-auto">
          <p className="text-xs tracking-[0.25em] text-[#8b282b] uppercase mb-3">
            What to bring
          </p>
          <h2
            id="documents-heading"
            className={`${bodoni_moda.className} text-3xl sm:text-4xl text-[#F7DF8C] font-bold mb-4`}
          >
            Papers to bring
          </h2>
          <p className="max-w-2xl text-base sm:text-lg text-[#f9f1e6]/90 font-light leading-relaxed">
            Keep these ready before you come to the office. If a paper is
            missing, the office will tell you what can be submitted later.
          </p>
          <ul className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-x-16">
            {documents.map((item) => (
              <li
                key={item}
                className="border-t border-[#8b282b]/50 py-5"
              >
                <p
                  className={`${bodoni_moda.className} text-lg sm:text-xl text-[#f9f1e6] font-medium leading-snug`}
                >
                  {item}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <div id="prospectus" className="scroll-mt-28">
        <CamoTorchSection
          imageSrc={camoBanner}
          className="border-y border-[#F7DF8C]/20"
          torchSize={340}
        >
          <section
            aria-labelledby="prospectus-heading"
            className="px-5 sm:px-8 lg:px-15 py-14 sm:py-20 max-w-4xl mx-auto text-center"
          >
            <h2
              id="prospectus-heading"
              className={`${bodoni_moda.className} text-3xl sm:text-4xl text-[#F7DF8C] font-bold mb-8`}
            >
              The prospectus is at the office
            </h2>
            <div className="mx-auto mb-8 h-px w-24 bg-gradient-to-r from-transparent via-[#F7DF8C] to-transparent" />
            <p className="text-base sm:text-lg text-[#f9f1e6]/90 font-light leading-relaxed">
              Ask for the printed booklet when you visit. It describes the
              school day and how to apply.
            </p>
            <div className="mt-10 flex flex-col items-center gap-6">
              <div className="flex w-full max-w-md items-center gap-4">
                <div className="h-px flex-1 bg-gradient-to-r from-transparent to-[#F7DF8C]" />
                <a
                  href="#how-to-apply"
                  className={`${bodoni_moda.className} text-white text-sm sm:text-base whitespace-nowrap`}
                >
                  How to apply
                </a>
                <div className="h-px flex-1 bg-gradient-to-l from-transparent to-[#F7DF8C]" />
              </div>
              <div className="flex w-full max-w-md items-center gap-4">
                <div className="h-px flex-1 bg-gradient-to-r from-transparent to-[#F7DF8C]" />
                <a
                  href="#papers"
                  className={`${bodoni_moda.className} text-white text-sm sm:text-base whitespace-nowrap`}
                >
                  Papers to bring
                </a>
                <div className="h-px flex-1 bg-gradient-to-l from-transparent to-[#F7DF8C]" />
              </div>
            </div>
          </section>
        </CamoTorchSection>
      </div>
    </main>
  );
}
